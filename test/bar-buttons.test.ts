import assert from "node:assert/strict";
import test from "node:test";
import { BAR_BUTTON_ICONS, BAR_BUTTON_LIMITS } from "../src/plugin/testing.ts";
import { startPlugin } from "./explicit.ts";
import type { Plugin } from "../src/plugin/index.ts";

const invalid = (run: () => unknown) =>
  assert.throws(run, (error: { code?: string }) => {
    assert.equal(error.code, "invalid");
    return true;
  });

test("a command's bar button: listed, clicked like its menu item, refused while disabled, gone after dispose", async () => {
  let runs = 0;
  let enabled = true;
  let open!: { dispose(): Promise<void> };
  const { host, plugin, stop } = await startPlugin(
    (plugin: Plugin) => {
      open = plugin.commands.add({
        id: "open",
        path: ["Plugin Store…"],
        button: { icon: "store", order: 200 },
        enabled: () => enabled,
        reason: () => (enabled ? null : "Offline"),
        run: () => void runs++,
      });
    },
    { capabilities: ["commands"] },
  );
  const [button] = host.barButtons;
  assert.ok(button);
  assert.deepEqual(
    {
      command: button.command,
      icon: button.icon,
      image: button.image,
      order: button.order,
      enabled: button.enabled,
      checked: button.checked,
      tooltip: button.tooltip,
    },
    {
      command: "open",
      icon: "store",
      image: false,
      order: 200,
      enabled: true,
      checked: false,
      tooltip: "Plugin Store",
    },
  );
  await button.click();
  assert.equal(runs, 1);
  enabled = false;
  plugin.update();
  await host.settle();
  const [disabled] = host.barButtons;
  assert.equal(disabled?.enabled, false);
  assert.equal(disabled?.tooltip, "Plugin Store\nOffline");
  await assert.rejects(disabled!.click(), { code: "command" });
  assert.equal(runs, 1);
  await open.dispose();
  await host.settle();
  assert.deepEqual(host.barButtons, []);
  await assert.rejects(disabled!.click(), { code: "missing" });
  await stop();
});

test("bar buttons are checked as the player checks them", async () => {
  const { host, plugin, stop } = await startPlugin(() => {}, {
    capabilities: ["commands"],
  });
  const add = (button: unknown, path: string[] = ["Thing"]) =>
    plugin.commands.add({
      id: `c${Math.random()}`,
      path,
      button: button as never,
      run() {},
    });
  invalid(() => add({ icon: "store", order: 1 }, []));
  invalid(() => add({ icon: "shopping-bag", order: 1 }));
  invalid(() => add({ icon: "store", order: -1 }));
  invalid(() => add({ icon: "store", order: BAR_BUTTON_LIMITS.maxOrder + 1 }));
  invalid(() => add({ icon: "store", order: 1.5 }));
  invalid(() => add("store"));
  // An image of the plugin is an icon too.
  const image = plugin.ui.image("/plugin/icon.png", { maxSide: 32 });
  plugin.commands.add({
    id: "image",
    path: ["Image Thing"],
    button: { icon: image, order: 5 },
    run() {},
  });
  // The second button of the same plugin stays a menu item only.
  plugin.commands.add({
    id: "second",
    path: ["Second"],
    button: { icon: "ai", order: 1 },
    run() {},
  });
  await host.settle();
  assert.deepEqual(
    host.barButtons.map((button) => [
      button.command,
      button.icon,
      button.image,
    ]),
    [["image", "/plugin/icon.png", true]],
  );
  assert.ok(host.commands.has("second"));
  assert.ok(BAR_BUTTON_ICONS.includes("ai"));
  await stop();
});

test("a button's notice: a function or set() turns it on and off, one state update each, the declaration untouched", async () => {
  let updates = 0;
  const { host, plugin, stop } = await startPlugin(
    (plugin: Plugin) => {
      plugin.commands.add({
        id: "open",
        path: ["Downloads…"],
        button: {
          icon: "update",
          order: 5,
          notice: () => (updates > 0 ? "content" : null),
        },
        run() {},
      });
    },
    { capabilities: ["commands"] },
  );
  const notice = () => host.barButtons[0]?.notice;
  assert.equal(notice(), null);
  // Nothing new sends nothing: the state is what older players take.
  assert.equal("notice" in host.command("open").state, false);
  assert.deepEqual(host.command("open").declaration.button, {
    icon: "update",
    order: 5,
  });
  updates = 2;
  plugin.update();
  await host.settle();
  assert.equal(notice(), "content");
  updates = 3; // still "content": no request
  plugin.update();
  await host.settle();
  assert.equal(host.sent("commands.update").length, 1);
  updates = 0;
  plugin.update();
  await host.settle();
  assert.equal(notice(), null);
  assert.equal(host.sent("commands.update").length, 2);
  assert.equal(host.sent("commands.register").length, 1);
  await stop();
});

test("Command.set replaces a button's notice; disabled and checked keep it", async () => {
  const { host, plugin, stop } = await startPlugin(() => {}, {
    capabilities: ["commands"],
  });
  const command = plugin.commands.add({
    id: "open",
    path: ["Open"],
    button: { icon: "open", order: 1, notice: "button" },
    run() {},
  });
  await host.settle();
  assert.equal(host.barButtons[0]?.notice, "button");
  command.set({ enabled: false, checked: true });
  await host.settle();
  assert.deepEqual(
    [host.barButtons[0]?.notice, host.barButtons[0]?.checked],
    ["button", true],
  );
  command.set({ notice: "content" });
  await host.settle();
  assert.equal(host.barButtons[0]?.notice, "content");
  command.set({ notice: null });
  await host.settle();
  assert.equal(host.barButtons[0]?.notice, null);
  await stop();
});

test("a notice is refused with another value and without a button, by the SDK and by the player", async () => {
  const { host, plugin, stop } = await startPlugin(() => {}, {
    capabilities: ["commands"],
  });
  for (const notice of ["dot", "", true, 1])
    invalid(() =>
      plugin.commands.add({
        id: `bad-${notice}`,
        path: [`Bad ${notice}`],
        button: { icon: "open", order: 1, notice: notice as never },
        run() {},
      }),
    );
  // set() reports, as for a bad reason: the last good state stays.
  const errors: unknown[] = [];
  plugin.onError((error) => void errors.push(error));
  const plain = plugin.commands.add({ id: "plain", path: ["Plain"], run() {} });
  plain.set({ notice: "content" });
  await host.settle();
  assert.deepEqual(
    errors.map((error) => (error as { code?: string }).code),
    ["invalid"],
  );
  assert.equal("notice" in host.command("plain").state, false);
  // The player's own checks, as a wire command meets them.
  const declaration = (button: object) => ({
    title: "Wire",
    path: ["Wire"],
    order: 0,
    group: "domain",
    radio: false,
    bindings: [],
    focus: null,
    repeat: false,
    ...button,
  });
  const wire = plugin.wire.commands.register({
    id: "wire",
    declaration: declaration({ button: { icon: "open", order: 1 } }),
    state: { notice: "content" },
  });
  await wire.ready;
  assert.equal(host.barButtons[0]?.notice, "content");
  await assert.rejects(wire.update({ notice: "dot" as never }), {
    code: "invalid",
  });
  await wire.update({ notice: null });
  assert.equal(host.barButtons[0]?.notice, null);
  await wire.dispose();
  const bare = plugin.wire.commands.register({
    id: "bare",
    declaration: declaration({}),
  });
  await bare.ready;
  await assert.rejects(bare.update({ notice: "content" }), {
    code: "command",
    message: /notice needs a button/,
  });
  await stop();
});

test("a command without a button sends no button field (older players refuse it)", async () => {
  const { host, stop } = await startPlugin(
    (plugin: Plugin) => {
      plugin.commands.add({ id: "plain", path: ["Plain"], run() {} });
    },
    { capabilities: ["commands"] },
  );
  assert.equal("button" in host.command("plain").declaration, false);
  assert.deepEqual(host.barButtons, []);
  await stop();
});
