package installation

import (
	"context"
	"errors"
	"strings"
	"testing"
)

func TestARKStopNeverKillsAfterControlFailure(t *testing.T) {
	for _, exited := range []bool{false, true} {
		calls := []string{}
		observations := 0
		manager, err := NewManager("node-test", "test-key", t.TempDir(), func(_ context.Context, args ...string) (string, error) {
			calls = append(calls, args[0])
			switch args[0] {
			case "container":
				observations++
				if exited && observations > 1 {
					return "false", nil
				}
				return "true", nil
			case "exec":
				return "", errors.New("control unavailable")
			default:
				t.Fatal("unexpected destructive fallback", args[0])
				return "", nil
			}
		})
		if err != nil {
			t.Fatal(err)
		}
		err = manager.stopARK(context.Background(), "service-test")
		if exited && err != nil || !exited && (err == nil || !strings.Contains(err.Error(), "ARK_SAVE_OR_CONTROL_UNAVAILABLE")) {
			t.Fatal("control failure or observed exit misreported", err)
		}
		if strings.Join(calls, ",") != "container,exec,container" {
			t.Fatal("unexpected stop sequence", calls)
		}
	}
}
