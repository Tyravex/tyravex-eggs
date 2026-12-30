package installation

import (
	"context"
	"errors"
	"github.com/Tyravex/agent/internal/games/steamgames"
	"strings"
	"time"
)

// Normal ARK shutdown requires a freshly saved world. A timeout never becomes an implicit Kill.
func (m *Manager) stopARK(ctx context.Context, id string) error {
	running, err := m.command(ctx, "container", "inspect", "--format", "{{.State.Running}}", containerName(id))
	if err != nil || strings.TrimSpace(running) != "true" {
		return err
	}
	deadline := time.Now().Add(120 * time.Second)
	control, cancel := context.WithTimeout(ctx, 75*time.Second)
	_, controlErr := m.command(control, "exec", containerName(id), "python3", "-c", steamgames.ArkStopScript)
	cancel()
	for time.Now().Before(deadline) {
		running, err = m.command(ctx, "container", "inspect", "--format", "{{.State.Running}}", containerName(id))
		if err != nil {
			return err
		}
		if strings.TrimSpace(running) != "true" {
			return nil
		}
		if controlErr != nil {
			return errors.New("ARK_SAVE_OR_CONTROL_UNAVAILABLE")
		}
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-time.After(time.Second):
		}
	}
	return errors.New("GAME_GRACEFUL_STOP_TIMEOUT")
}
