package steamgames

import (
	"context"
	"os"
	"os/exec"
	"strconv"
	"strings"
	"testing"
	"time"
)

func TestARKPrivateControlContract(t *testing.T) {
	recipe, ok := Lookup("tyravex.ark.survivalevolved")
	if !ok || recipe.AppID != 376030 || recipe.Configuration != "ark" || recipe.ConsoleInput || len(recipe.Ports) != 3 {
		t.Fatal("incorrect native ARK contract")
	}
	for _, port := range recipe.Ports {
		if port.Protocol != "udp" {
			t.Fatal("private control transport published")
		}
	}
	for _, password := range []string{"short", strings.Repeat("a", 65), strings.Repeat("a", 23) + "!", strings.Repeat("a", 23) + "\n"} {
		if _, err := recipe.Environment(map[string]string{"ADMIN_PASSWORD": password}); err == nil {
			t.Fatal("weak or malformed control password accepted")
		}
	}
	if _, err := recipe.Environment(map[string]string{"ADMIN_PASSWORD": strings.Repeat("Ab9", 8)}); err != nil {
		t.Fatal(err)
	}
	if recipe.InstallTimeout() != 2*time.Hour {
		t.Fatal("large installation budget missing")
	}
}

func TestARKConfigurationAndSaveBeforeExitContainer(t *testing.T) {
	if os.Getenv("TYRAVEX_GAME_CONTAINER_TESTS") != "1" {
		t.Skip("isolated native configuration acceptance is opt-in")
	}
	recipe, _ := Lookup("tyravex.ark.survivalevolved")
	prefix := strings.TrimSuffix(LauncherFor(recipe), launchScript)
	script := prefix + "\nimport json,threading,socket,struct,types\ncontrol=types.ModuleType('ark_control')\nexec(" + strconv.Quote(ArkStopScript) + ",control.__dict__)\n" + `
workspace=pathlib.Path(tempfile.mkdtemp());base=workspace/'project';base.mkdir()
os.environ.update(TYRAVEX_GAME_HOST_PORT='32200',SERVER_NAME='Friends % server',MAX_PLAYERS='12')
configure_native_game({},base)
target=base/'ShooterGame/Saved/Config/LinuxServer/GameUserSettings.ini'
def settings():
 p=configparser.ConfigParser(interpolation=None,strict=False);p.read(target);return p
secret=(workspace/'.ark-control').read_text();assert len(secret)==48
p=settings();assert p['URL']['port']=='32200' and p['URL']['peerport']=='32201'
assert p['ServerSettings']['queryport']=='32202' and p['ServerSettings']['rconport']=='29000'
assert p['ServerSettings']['serveradminpassword']==secret and p['SessionSettings']['sessionname']=='Friends % server'
assert stat.S_IMODE((workspace/'.ark-control').stat().st_mode)==0o600
target.write_text('[Custom]\nOption=kept\n[URL]\nPort=1\n[ServerSettings]\nRCONEnabled=False\nServerAdminPassword=wrong\n')
configure_native_game({},base);p=settings()
assert p['Custom']['option']=='kept' and p['URL']['port']=='32200'
assert p['ServerSettings']['serveradminpassword']==secret and p['ServerSettings']['rconenabled']=='True'
target.write_text('[/Script/ShooterGame.ShooterGameUserSettings]\nLastJoinedSessionPerCategory=first\nLastJoinedSessionPerCategory=second\n[ServerSettings]\nServerPVE=True\n+RCONEnabled=False\nserveradminpassword=wrong\n')
configure_native_game({},base);configure_native_game({},base);p=settings()
text=target.read_text()
assert text.count('LastJoinedSessionPerCategory=')==2
assert 'ServerAdminPassword='+secret in text and 'RCONEnabled=True' in text and '+RCONEnabled=False' not in text
assert 'ServerPVE=True' in text and p['ServerSettings']['serveradminpassword']==secret

for raw in ['[URL]\nPort=1\n[url]\nPort=2','[DEFAULT]\nInherited=bad','X'*131073]:
 target.write_text(raw)
 try:configure_native_game({},base)
 except (ValueError,configparser.Error):pass
 else:raise AssertionError('unsafe INI accepted')
target.unlink();outside=workspace/'outside';outside.write_text('unchanged');target.symlink_to(outside)
try:configure_native_game({},base)
except OSError:pass
else:raise AssertionError('configuration symlink followed')
assert outside.read_text()=='unchanged'
target.unlink();configure_native_game({},base)
credential=workspace/'.ark-control';credential.unlink();credential.symlink_to(outside)
try:configure_native_game({},base)
except OSError:pass
else:raise AssertionError('private credential symlink followed')
credential.unlink();configure_native_game({},base);secret=credential.read_text()
os.environ['ADMIN_PASSWORD']='too-short'
try:configure_native_game({},base)
except ValueError:pass
else:raise AssertionError('short control credential accepted')
del os.environ['ADMIN_PASSWORD']
control.CONTROL_PATH=str(credential);control.PROJECT_ROOT=str(base);control.SAVE_TIMEOUT_SECONDS=1.2
world=base/'ShooterGame/Saved/SavedArks/TheIsland.ark';world.parent.mkdir(parents=True)
def scenario(save,authorized,acknowledged=True):
 commands=[];errors=[]
 listener=socket.socket();listener.bind(('127.0.0.1',0));listener.listen(1);listener.settimeout(4)
 control.CONTROL_PORT=listener.getsockname()[1]
 def server():
  try:
   channel,_=listener.accept()
   with channel:
    channel.settimeout(2)
    def frame():
     length=struct.unpack('<i',control.receive(channel,4))[0]
     data=control.receive(channel,length);ident,kind=struct.unpack_from('<ii',data)
     return ident,kind,data[8:-2].decode()
    ident,kind,password=frame();assert kind==3 and password==secret
    control.packet(channel,ident if authorized else -1,2,'')
    if not authorized:return
    ident,kind,value=frame();commands.append(value);assert value=='SaveWorld'
    if save:world.write_bytes(b'isolated-save-data')
    control.packet(channel,ident,0,'World Saved' if acknowledged else 'Server received, But no response!!')
    try:ident,kind,value=frame();commands.append(value)
    except (ValueError,socket.timeout):pass
  except Exception as error:errors.append(str(error))
  finally:listener.close()
 worker=threading.Thread(target=server);worker.start()
 try:control.stop_ark()
 except ValueError:
  assert not save or not authorized or not acknowledged
 else:assert save and authorized and acknowledged
 worker.join(5);assert not worker.is_alive() and not errors,errors
 assert commands==(['SaveWorld','DoExit'] if save and authorized and acknowledged else ['SaveWorld'] if authorized else []),commands
scenario(False,True);scenario(True,True);scenario(False,False);scenario(True,True,False)
print('ARK_CONFIGURATION_AND_SAVE_CONTROL_OK')
`
	ctx, cancel := context.WithTimeout(context.Background(), 90*time.Second)
	defer cancel()
	command := exec.CommandContext(ctx, "docker", "run", "--rm", "-i", "--label", "dev.tyravex.task=ark-control-test", "--network", "none", "--memory", "128m", "--pids-limit", "32", "--cap-drop", "ALL", "--read-only", "--user", "1000:1000", "--tmpfs", "/tmp:rw,size=64m", "--entrypoint", "python3", RuntimeImage, "-")
	command.Stdin = strings.NewReader(script)
	output, err := command.CombinedOutput()
	if err != nil || !strings.Contains(string(output), "ARK_CONFIGURATION_AND_SAVE_CONTROL_OK") {
		t.Fatalf("ARK configuration or save safety failed: %v %s", err, output)
	}
}
