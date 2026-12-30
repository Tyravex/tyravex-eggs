"""Save the fixed ARK world before requesting normal process exit; never escalate to Kill."""
import os,pathlib,re,socket,stat,struct,time

def receive(channel,count):
    data=b''
    while len(data)<count:
        part=channel.recv(count-len(data))
        if not part:raise ValueError('closed control channel')
        data+=part
    return data

def packet(channel,ident,kind,value):
    body=struct.pack('<ii',ident,kind)+value.encode()+bytes([0,0])
    channel.sendall(struct.pack('<i',len(body))+body)

def read_frame(channel):
    length=struct.unpack('<i',receive(channel,4))[0]
    if not 10<=length<=65536:raise ValueError('invalid control packet')
    body=receive(channel,length)
    if body[-2:]!=bytes([0,0]):raise ValueError('invalid control frame')
    ident,kind=struct.unpack_from('<ii',body)
    return ident,kind,body[8:-2].decode('utf-8',errors='replace')

def read_packet(channel):
    return read_frame(channel)[:2]

CONTROL_PATH='/app/.ark-control'
PROJECT_ROOT='/app/project'
CONTROL_PORT=29000
SAVE_TIMEOUT_SECONDS=65

def stop_ark():
    fd=os.open(CONTROL_PATH,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
    with os.fdopen(fd,'rb') as stream:
        if not stat.S_ISREG(os.fstat(stream.fileno()).st_mode):raise ValueError('invalid control state')
        raw=stream.read(65)
    if not re.fullmatch(rb'[A-Za-z0-9]{24,64}',raw):raise ValueError('invalid control state')
    root=pathlib.Path(PROJECT_ROOT).resolve(strict=True)
    world=root/'ShooterGame/Saved/SavedArks/TheIsland.ark'
    if not world.resolve().is_relative_to(root) or world.is_symlink():raise ValueError('invalid save path')
    previous=world.stat().st_mtime_ns if world.exists() else -1
    with socket.create_connection(('127.0.0.1',CONTROL_PORT),timeout=5) as channel:
        packet(channel,1,3,raw.decode('ascii'))
        for _ in range(4):
            ident,kind=read_packet(channel)
            if ident==-1:raise ValueError('authentication failed')
            if ident==1 and kind==2:break
        else:raise ValueError('authentication not confirmed')
        packet(channel,2,2,'SaveWorld')
        # A new mtime can appear while Unreal is still serializing the world.
        # Never race shutdown against that write: require the actual command response first.
        deadline=time.monotonic()+SAVE_TIMEOUT_SECONDS
        channel.settimeout(SAVE_TIMEOUT_SECONDS)
        ident,kind,response=read_frame(channel)
        if ident!=2 or kind!=0 or response.strip().casefold()!='world saved':raise ValueError('save not acknowledged')
        stable=None;stable_since=None
        while time.monotonic()<deadline:
            if world.is_file() and not world.is_symlink():
                metadata=world.stat();current=(metadata.st_size,metadata.st_mtime_ns)
                if current[0]>0 and current[1]>previous:
                    if current!=stable:stable=current;stable_since=time.monotonic()
                    elif time.monotonic()-stable_since>=.5:break
            time.sleep(.1)
        else:raise ValueError('save not confirmed')
        packet(channel,3,2,'DoExit')
    print('ARK_SAVE_AND_EXIT_REQUESTED',flush=True)

if __name__=='__main__':
    try:stop_ark()
    except Exception:raise SystemExit('ARK_SAVE_OR_CONTROL_UNAVAILABLE') from None
