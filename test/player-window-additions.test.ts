// SDK 1.11.6 additions: OSD duration, subtitle line seeks, a start time on
// open, maximize and minimize.
import assert from "node:assert/strict";
import test from "node:test";
import { OSD_LIMITS, TestHost } from "../src/plugin/testing.ts";
import { startPlugin } from "./explicit.ts";
import type { Plugin } from "../src/plugin/index.ts";

async function started(host = new TestHost()) {
  let plugin!: Plugin;
  const result = await startPlugin(
    (p: Plugin) => {
      plugin = p;
      p.player.stream(() => {});
    },
    { host },
  );
  return { ...result, plugin };
}

const rejects = async (promise: Promise<unknown>, code: string) =>
  assert.rejects(promise, (error: { code?: string }) => {
    assert.equal(error.code, code);
    return true;
  });

test("osd.show takes durationMs, an integer of 500..30000 ms, sent only when given", async () => {
  const { host, plugin, stop } = await started();
  assert.equal(OSD_LIMITS.minDurationMs, 500);
  assert.equal(OSD_LIMITS.maxDurationMs, 30_000);
  await plugin.osd.show("Hello");
  await plugin.osd.show("Long", null, { durationMs: 6000 });
  assert.deepEqual(
    host.sent("osd.show").map((p) => p.durationMs ?? "default"),
    ["default", 6000],
  );
  for (const bad of [499, 30_001, 1.5, Number.NaN, "1000" as unknown as number])
    await rejects(plugin.osd.show("x", null, { durationMs: bad }), "invalid");
  assert.equal(host.sent("osd.show").length, 2, "refused before sending");
  // The test host refuses what the player refuses.
  await rejects(
    plugin.wire.request("osd.show", { text: "x", durationMs: 100 }),
    "invalid",
  );
  await stop();
});

test("seekSubtitle sends player.seekSubtitle, needs a selected subtitle and is conditional", async () => {
  const host = new TestHost();
  host.openElsewhere("/movie.mkv");
  const { plugin, stop } = await started(host);
  await rejects(plugin.player.seekSubtitle("next"), "unavailable");
  host.subtitles.selection.target = { kind: "embedded", id: 1 };
  await plugin.player.seekSubtitle("next");
  await plugin.player.seekSubtitle("previous");
  await plugin.player.seekSubtitle("current");
  assert.deepEqual(
    host.sent("player.seekSubtitle").map((p) => p.direction),
    ["next", "next", "previous", "current"], // the refused one first
  );
  await rejects(plugin.player.seekSubtitle("last" as "next"), "invalid");
  const seen = plugin.player.state;
  await plugin.player.setPaused(true);
  await rejects(
    plugin.player.seekSubtitle("next", { ifCurrent: seen }),
    "stale",
  );
  host.openElsewhere("/next.mkv", "loading");
  await rejects(plugin.player.seekSubtitle("next"), "unavailable");
  await stop();
});

test("open takes start: sent with the open intent when above 0, checked first", async () => {
  const { host, plugin, stop } = await started();
  await plugin.player.open("/a.mp4", { start: 754.5 });
  await plugin.player.open("/b.mp4", { start: 0 });
  await plugin.player.open("/c.mp4");
  assert.deepEqual(
    host
      .sent("source.submit")
      .map((p) => (p.intent as { start?: number }).start ?? null),
    [754.5, null, null],
    "0 and omitted stay off the wire",
  );
  for (const bad of [-1, Number.POSITIVE_INFINITY, Number.NaN])
    await rejects(plugin.player.open("/d.mp4", { start: bad }), "invalid");
  assert.equal(host.sent("source.submit").length, 3);
  await stop();
});

test("window.setMaximized and setMinimized: booleans; maximize is refused in fullscreen", async () => {
  const host = new TestHost();
  const { plugin, stop } = await started(host);
  await plugin.window.setMaximized(true);
  assert.equal(host.mainWindow.maximized, true);
  await plugin.window.setMaximized(false);
  assert.equal(host.mainWindow.maximized, false);
  await plugin.window.setMinimized(true);
  assert.equal(host.mainWindow.minimized, true);
  await plugin.window.setMinimized(false);
  assert.equal(host.mainWindow.minimized, false);
  await rejects(plugin.window.setMaximized(1 as unknown as boolean), "invalid");
  await rejects(
    plugin.window.setMinimized("yes" as unknown as boolean),
    "invalid",
  );
  host.setMainWindow({ fullscreen: true });
  await rejects(plugin.window.setMaximized(true), "unavailable");
  await plugin.window.setMinimized(true);
  assert.deepEqual(
    host.sent("window.setMaximized").map((p) => p.maximized),
    [true, false, true],
  );
  await stop();
});
