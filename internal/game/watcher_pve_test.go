package game

import (
	"strings"
	"sync"
	"testing"
)

type silentLogger struct{}

func (silentLogger) Debug(string)   {}
func (silentLogger) Info(string)    {}
func (silentLogger) Warning(string) {}
func (silentLogger) Error(string)   {}

// The two raids below are taken from a player's EFT 1.3.5.1.49322 log (one
// PvP raid, then one PvE raid, both on Customs). Profile, server, session and
// raid IDs are replaced with placeholders; everything else is as logged.
//
// The difference that broke PvE detection: the PvE raid has no
// TRACE-NetworkGameCreate profileStatus line, so "Location: bigmap" never
// appears. The map is only in the scene preset bundle name and in the new
// [Transit] line's Locations field.
const pvpRaid135 = `2026-12-16 09:45:17.185|1.3.5.1.49322|Info|application|Session mode: Regular
2026-12-16 09:46:04.563|1.3.5.1.49322|Debug|application|Matching with group id:
2026-12-16 09:46:05.408|1.3.5.1.49322|Info|application|scene preset path:maps/customs_preset.bundle rcid:bigmap.scenespreset.asset
2026-12-16 09:46:17.874|1.3.5.1.49322|Info|application|MatchingCompleted:8.88 real:13.31 diff:4.43
2026-12-16 09:46:20.059|1.3.5.1.49322|Info|application|GamePrepared:10.79 real:15.49 diff:4.69
2026-12-16 09:46:20.412|1.3.5.1.49322|Debug|application|TRACE-NetworkGameCreate profileStatus: 'Profileid: 000000000000000000000001, Status: Busy, RaidMode: Online, Ip: 203.0.113.10, Port: 17005, Location: bigmap, Sid: xx-xxx00lgs000_000000000000000000000002_16.12.26_01-21-28, GameMode: deathmatch, shortId: ABC123'
2026-12-16 09:46:33.324|1.3.5.1.49322|Info|application|LocationLoaded:14.04 real:28.76 diff:14.72
2026-12-16 09:53:09.265|1.3.5.1.49322|Info|application|GameStarted:404.34(404.34) real:424.7(424.7) diff:20.36
2026-12-16 09:53:09.655|1.3.5.1.49322|Info|application|[Transit] ` + "`000000000000000000000001`" + ` Count:0, EventPlayer:False
`

const pveRaid135 = `2026-12-16 09:58:21.889|1.3.5.1.49322|Info|application|Session mode: Pve
2026-12-16 09:59:01.757|1.3.5.1.49322|Info|application|MatchingCompleted:0 real:0 diff:0
2026-12-16 09:59:02.339|1.3.5.1.49322|Info|application|scene preset path:maps/customs_preset.bundle rcid:bigmap.scenespreset.asset
2026-12-16 09:59:26.717|1.3.5.1.49322|Info|application|LocationLoaded:19.58 real:24.96 diff:5.37
2026-12-16 09:59:27.332|1.3.5.1.49322|Info|application|GamePrepared:20.2 real:25.57 diff:5.36
2026-12-16 09:59:29.603|1.3.5.1.49322|Info|application|[Transit] Flag:Common, RaidId:000000000000000000000003, Count:0, Locations:bigmap ->
2026-12-16 10:00:01.676|1.3.5.1.49322|Info|application|GameStarted:46.95(0) real:59.91(0) diff:12.95
`

// mapEvents records every mapLoaded the watcher emits.
type mapEvents struct {
	gw  *Watcher
	mu  sync.Mutex
	got []RaidInfo
}

func watchMapEvents(gw *Watcher) *mapEvents {
	ev := &mapEvents{gw: gw}
	gw.OnEvent("mapLoaded", func(data interface{}) {
		ri := data.(map[string]interface{})["raidInfo"].(RaidInfo)
		ev.mu.Lock()
		ev.got = append(ev.got, ri)
		ev.mu.Unlock()
	})
	return ev
}

// waitFor returns every mapLoaded sent so far. Handlers run on their own
// goroutines, so it first waits for all of them to finish: an extra event
// can't still be on its way when the caller counts.
func (ev *mapEvents) waitFor(t *testing.T, n int) []RaidInfo {
	t.Helper()
	ev.gw.handlersWG.Wait()
	ev.mu.Lock()
	defer ev.mu.Unlock()
	if len(ev.got) < n {
		t.Fatalf("want at least %d mapLoaded events, got %d", n, len(ev.got))
	}
	return append([]RaidInfo(nil), ev.got...)
}

func withCRLF(s string) string { return strings.ReplaceAll(s, "\n", "\r\n") }

func TestPvERaid135DetectsMap(t *testing.T) {
	// The player's log uses CRLF line endings; check both.
	for name, log := range map[string]string{"LF": pveRaid135, "CRLF": withCRLF(pveRaid135)} {
		t.Run(name, func(t *testing.T) {
			gw := NewWatcher(silentLogger{})
			ev := watchMapEvents(gw)

			gw.parseLogData(log, false)
			got := ev.waitFor(t, 1)

			if len(got) != 1 {
				t.Fatalf("want 1 mapLoaded (the transit line confirms, it doesn't resend), got %d: %+v", len(got), got)
			}
			if got[0].NormalizedMap != "customs" {
				t.Errorf("mapLoaded sent %q, want customs", got[0].NormalizedMap)
			}

			ri := gw.GetRaidInfo()
			if ri.Map != "bigmap" || ri.NormalizedMap != "customs" {
				t.Errorf("raid map = %q -> %q, want bigmap -> customs from the transit line", ri.Map, ri.NormalizedMap)
			}
			if ri.ProfileType != "Pve" {
				t.Errorf("profile type = %q, want Pve", ri.ProfileType)
			}
			if ri.Online {
				t.Error("PvE raid marked online")
			}
			if ri.RaidID != "000000000000000000000003" {
				t.Errorf("raid ID = %q, want the RaidId from the transit line", ri.RaidID)
			}
		})
	}
}

// When the bundle name can't be resolved, the transit line alone must still
// detect the map.
func TestPvETransitLineAloneDetectsMap(t *testing.T) {
	log := `2026-12-16 09:58:21.889|1.3.5.1.49322|Info|application|Session mode: Pve
2026-12-16 09:59:02.339|1.3.5.1.49322|Info|application|scene preset path:maps/some_future_map_preset.bundle rcid:somefuturemap.scenespreset.asset
2026-12-16 09:59:29.603|1.3.5.1.49322|Info|application|[Transit] Flag:Common, RaidId:000000000000000000000003, Count:0, Locations:Interchange ->
`
	gw := NewWatcher(silentLogger{})
	ev := watchMapEvents(gw)

	gw.parseLogData(log, false)
	got := ev.waitFor(t, 1)

	if len(got) != 1 || got[0].NormalizedMap != "interchange" {
		t.Fatalf("want one mapLoaded for interchange, got %+v", got)
	}
}

// Locations lists every map of a transit chain; the player is on the last.
// The chain format here is assumed from the single-map line, which ends in
// " -> " ready for the next entry.
func TestPvETransitChainUsesLastLocation(t *testing.T) {
	log := `2026-12-16 10:30:00.000|1.3.5.1.49322|Info|application|[Transit] Flag:Common, RaidId:000000000000000000000003, Count:1, Locations:bigmap -> Woods ->
`
	gw := NewWatcher(silentLogger{})
	ev := watchMapEvents(gw)

	gw.parseLogData(log, false)
	got := ev.waitFor(t, 1)

	if len(got) != 1 || got[0].NormalizedMap != "woods" {
		t.Fatalf("want one mapLoaded for woods, got %+v", got)
	}
}

// PvP must keep working from the profileStatus line, and its own [Transit]
// line (no Locations) must not touch the map.
func TestPvPRaid135StillDetectsMap(t *testing.T) {
	gw := NewWatcher(silentLogger{})
	ev := watchMapEvents(gw)

	gw.parseLogData(withCRLF(pvpRaid135), false)
	got := ev.waitFor(t, 2) // scene preset fallback, then profileStatus

	if len(got) != 2 {
		t.Fatalf("want 2 mapLoaded events, got %d: %+v", len(got), got)
	}
	ri := gw.GetRaidInfo()
	if ri.Map != "bigmap" || ri.NormalizedMap != "customs" || !ri.Online {
		t.Errorf("PvP raid info = %+v, want bigmap/customs, online", ri)
	}
}

func TestScenePresetBundleNames(t *testing.T) {
	cases := map[string]string{
		"customs_preset":       "customs",
		"factory_day_preset":   "factory",
		"factory_night_preset": "factory",
		"woods_preset":         "woods",
		"shoreline_preset":     "shoreline",
		"lighthouse_preset":    "lighthouse",
		"rezerv_base_preset":   "reserve",
		"laboratory_preset":    "the-lab",
		"sandbox_preset":       "ground-zero",
		"sandbox_high_preset":  "ground-zero",
		"city_preset":          "streets-of-tarkov",
		"shopping_mall":        "interchange",
	}
	for bundle, want := range cases {
		t.Run(bundle, func(t *testing.T) {
			gw := NewWatcher(silentLogger{})
			ev := watchMapEvents(gw)

			gw.parseLogData("2026-12-16 09:59:02.339|1.3.5.1.49322|Info|application|scene preset path:maps/"+
				bundle+".bundle rcid:x.scenespreset.asset\r\n", false)
			got := ev.waitFor(t, 1)

			if len(got) != 1 || got[0].NormalizedMap != want {
				t.Fatalf("bundle %s: want one mapLoaded for %s, got %+v", bundle, want, got)
			}
		})
	}
}

// A PvE raid that ends in the menu (SelectProfile) keeps the last raid's map
// in raidInfo. If the next raid is on the same map and its scene preset line
// can't be used, the transit line must still send the map: the app clears its
// own map when the raid ends.
func TestPvESameMapTwiceSendsMapEachRaid(t *testing.T) {
	const backToMenu = "2026-12-16 10:20:00.000|1.3.5.1.49322|Info|application|SelectProfile ProfileId:000000000000000000000001 AccountId:0000001\n"
	const secondRaid = `2026-12-16 10:21:00.000|1.3.5.1.49322|Info|application|Session mode: Pve
2026-12-16 10:21:40.000|1.3.5.1.49322|Info|application|scene preset path:maps/some_future_map_preset.bundle rcid:somefuturemap.scenespreset.asset
2026-12-16 10:22:05.000|1.3.5.1.49322|Info|application|LocationLoaded:19.58 real:24.96 diff:5.37
2026-12-16 10:22:08.000|1.3.5.1.49322|Info|application|[Transit] Flag:Common, RaidId:000000000000000000000004, Count:0, Locations:bigmap ->
2026-12-16 10:22:40.000|1.3.5.1.49322|Info|application|GameStarted:46.95(0) real:59.91(0) diff:12.95
`
	gw := NewWatcher(silentLogger{})
	ev := watchMapEvents(gw)

	gw.parseLogData(pveRaid135+backToMenu+secondRaid, false)
	got := ev.waitFor(t, 2)

	if len(got) != 2 {
		t.Fatalf("want one mapLoaded per raid (2), got %d: %+v", len(got), got)
	}
	// The first raid's map comes from its scene preset, before the transit
	// line gives a raid ID; the second raid's comes from its transit line.
	// Handlers run on their own goroutines, so the two can arrive in either
	// order.
	secondRaidEvents := 0
	for _, ri := range got {
		if ri.NormalizedMap != "customs" {
			t.Errorf("mapLoaded sent %q, want customs", ri.NormalizedMap)
		}
		if ri.RaidID == "000000000000000000000004" {
			secondRaidEvents++
		}
	}
	if secondRaidEvents != 1 {
		t.Errorf("want one mapLoaded with the second raid's ID, got %+v", got)
	}
}
