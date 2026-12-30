"""Manage allocated ARK bindings and a private persistent control credential."""
import pathlib, re

def configure_ark(recipe,base):
    primary=int(os.environ['TYRAVEX_GAME_HOST_PORT'])
    if not 1024<=primary<=65533:raise ValueError('invalid allocation')
    control={'value':''}
    supplied=os.environ.get('ADMIN_PASSWORD','')
    if supplied and not re.fullmatch(r'[A-Za-z0-9]{24,64}',supplied):raise ValueError('invalid control credential')
    def credential(raw):
        value=raw.decode('ascii') if raw else secrets.token_hex(24)
        if not re.fullmatch(r'[A-Za-z0-9]{24,64}',value):raise ValueError('invalid control state')
        control['value']=supplied or value
        return control['value'].encode('ascii')
    # Keep the active control snapshot outside user-editable project configuration.
    _managed_file(base.parent,[],'.ark-control',credential)
    settings={
        'ServerSettings':{'ServerPassword':os.environ.get('SERVER_PASSWORD',''),'ServerAdminPassword':control['value'],'RCONEnabled':'True','RCONPort':'29000','QueryPort':str(primary+2)},
        'SessionSettings':{'SessionName':os.environ.get('SERVER_NAME','Tyravex')},
        '/Script/Engine.GameSession':{'MaxPlayers':os.environ.get('MAX_PLAYERS','12')},
        'URL':{'Port':str(primary),'PeerPort':str(primary+1)}
    }
    _managed_file(base,['ShooterGame','Saved','Config','LinuxServer'],'GameUserSettings.ini',lambda raw:_ark_ini(raw,settings))


def _ark_ini(raw,settings):
    # Unreal writes repeated array keys and reads case-sensitive property spellings.
    # Keep owner lines verbatim; replace only reviewed fields with canonical names.
    canonical={name.casefold():name for name in settings}
    sections=[];prefix=[];current=None;seen=set()
    for line in raw.decode('utf-8-sig').splitlines():
        stripped=line.strip()
        if stripped.startswith('['):
            match=re.fullmatch(r'\[([^\]\r\n]+)\]\s*(?:[;#].*)?',stripped)
            if not match:raise ValueError('invalid section')
            name=match[1];key=name.casefold()
            if key=='default' or key in seen:raise ValueError('ambiguous sections')
            seen.add(key);current=[canonical.get(key,name),[]];sections.append(current)
        elif current is None:
            if stripped and not stripped.startswith((';','#')):raise ValueError('setting outside section')
            prefix.append(line)
        else:
            name,lines=current
            managed=settings.get(name,{})
            option,separator,_=line.partition('=')
            key=option.strip().lstrip('+-!.').casefold()
            if separator and key in {field.casefold() for field in managed}:continue
            lines.append(line)
    output=prefix[:]
    for name,lines in sections:
        output.append('['+name+']');output.extend(lines)
        output.extend(field+'='+value for field,value in settings.get(name,{}).items())
    for name,values in settings.items():
        if name.casefold() not in seen:
            output.append('['+name+']');output.extend(field+'='+value for field,value in values.items())
    return ('\n'.join(output)+'\n').encode('utf-8')
