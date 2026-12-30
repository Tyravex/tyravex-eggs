package installation

import (
	"context"
	"fmt"
	"github.com/Tyravex/agent/internal/games/steamgames"
	"os/exec"
	"strconv"
	"strings"
	"testing"
	"time"
)

// Validate the real game's identity and persistent owner files, independently of container liveness.
func verifySteamBatchApplication(t *testing.T, ctx context.Context, m *Manager, id, recipeID string, port int, restarted bool) {
	t.Helper()
	queryPort := port
	expectedFolder, expectedMap := "bms", "dm_crossfire"
	if recipeID == "ark-survival-evolved" {
		queryPort += 2
		expectedFolder = "ark_survival_evolved"
		expectedMap = "TheIsland"
	}
	script := `import pathlib,socket,struct,sys,configparser
recipe,port,restarted=sys.argv[1],int(sys.argv[2]),sys.argv[3]=='true'
base=pathlib.Path('/app/project');marker=base/'tyravex-acceptance.txt'
if restarted:assert marker.read_text()=='persistent owner data'
else:marker.write_text('persistent owner data')
query=bytes([255,255,255,255,84])+b'Source Engine Query'+bytes([0])
with socket.socket(socket.AF_INET,socket.SOCK_DGRAM) as channel:
 channel.settimeout(3);endpoint=(socket.gethostbyname(socket.gethostname()) if recipe=='black-mesa' else '127.0.0.1',port);channel.sendto(query,endpoint);data,_=channel.recvfrom(65535)
 if data[:5]==bytes([255,255,255,255,65]):
  channel.sendto(query+data[5:9],endpoint);data,_=channel.recvfrom(65535)
 assert data[:5]==bytes([255,255,255,255,73])
 fields=data[6:].split(bytes([0]),4);assert fields[1]==sys.argv[5].encode(),fields[1]
 assert fields[4][3]==(12 if recipe=='ark-survival-evolved' else 16),fields[4][3]
if recipe=='black-mesa':
 assert fields[2]==b'bms'
 cfg=base/'bms/cfg/tyravex-owner-acceptance.cfg'
 if restarted:assert cfg.read_text()=='// persistent owner configuration\n'
 else:cfg.write_text('// persistent owner configuration\n')
else:
 cfg=base/'ShooterGame/Saved/Config/LinuxServer/GameUserSettings.ini'
 p=configparser.ConfigParser(interpolation=None,strict=False);p.read(cfg)
 secret=pathlib.Path('/app/.ark-control').read_text()
 assert len(secret)==48 and p['ServerSettings']['serveradminpassword']==secret
 assert p['ServerSettings']['queryport']==str(port) and p['ServerSettings']['rconport']=='29000'
 assert p['URL']['port']==str(port-2)
 if restarted:
  world=base/'ShooterGame/Saved/SavedArks/TheIsland.ark'
  assert world.is_file() and world.stat().st_size>0
print('NATIVE_BATCH_APPLICATION_AND_PERSISTENCE_OK')
`
	output, err := exec.CommandContext(ctx, "docker", "exec", containerName(id), "python3", "-c", script, recipeID, strconv.Itoa(queryPort), fmt.Sprint(restarted), expectedFolder, expectedMap).CombinedOutput()
	if err != nil || !strings.Contains(string(output), "NATIVE_BATCH_APPLICATION_AND_PERSISTENCE_OK") {
		t.Fatalf("actual game contract failed: %v %s", err, output)
	}
	if recipeID == "black-mesa" {
		since := time.Now().UTC().Format(time.RFC3339Nano)
		if err = m.consoleInput(ctx, containerName(id), "echo TYRAVEX_BLACK_MESA_CONSOLE_OK"); err != nil {
			t.Fatal(err)
		}
		deadline := time.Now().Add(20 * time.Second)
		for time.Now().Before(deadline) {
			logs, _ := exec.CommandContext(ctx, "docker", "logs", "--since", since, containerName(id)).CombinedOutput()
			for _, line := range strings.Split(string(logs), "\n") {
				if strings.Contains(line, "TYRAVEX_BLACK_MESA_CONSOLE_OK") && !strings.Contains(line, "echo ") {
					t.Log("BLACK_MESA_CONSOLE_AND_PERSISTENCE_OK")
					return
				}
			}
			time.Sleep(250 * time.Millisecond)
		}
		t.Fatal("game did not acknowledge console input")
	}
	t.Log("ARK_GAME_AND_PERSISTENCE_OK")
}

func verifySteamBatchNormalExit(t *testing.T, ctx context.Context, id, recipeID string) {
	t.Helper()
	output, err := exec.CommandContext(ctx, "docker", "inspect", "--format", `{{.State.ExitCode}} {{.State.OOMKilled}}`, containerName(id)).CombinedOutput()
	if err != nil || strings.TrimSpace(string(output)) != "0 false" {
		t.Fatalf("%s did not exit cleanly: %v %s", recipeID, err, output)
	}
	t.Log("NATIVE_BATCH_CLEAN_EXIT_OK " + recipeID)
}

// A query socket can become live before the world is controllable. Require a real authenticated reply.
func arkControlReady(ctx context.Context, container string) bool {
	script := strings.Split(steamgames.ArkStopScript, "if __name__=='__main__':")[0] + `
try:
 fd=os.open(CONTROL_PATH,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
 with os.fdopen(fd,'rb') as stream:
  assert stat.S_ISREG(os.fstat(stream.fileno()).st_mode)
  raw=stream.read(65)
 assert re.fullmatch(rb'[A-Za-z0-9]{24,64}',raw)
 with socket.create_connection(('127.0.0.1',CONTROL_PORT),timeout=1) as channel:
  packet(channel,1,3,raw.decode('ascii'))
  for _ in range(4):
   ident,kind=read_packet(channel)
   assert ident!=-1
   if ident==1 and kind==2:break
  else:raise ValueError('authentication not confirmed')
  packet(channel,2,2,'ListPlayers')
  ident,kind=read_packet(channel)
  assert ident==2 and kind==0
 print('ARK_AUTHENTICATED_CONTROL_READY')
except Exception:print('WAIT')
`
	probe, cancel := context.WithTimeout(ctx, 4*time.Second)
	defer cancel()
	output, err := exec.CommandContext(probe, "docker", "exec", container, "python3", "-c", script).CombinedOutput()
	return err == nil && strings.TrimSpace(string(output)) == "ARK_AUTHENTICATED_CONTROL_READY"
}
