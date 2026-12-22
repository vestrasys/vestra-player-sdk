/**
 * The API categories whose reference documentation is complete, and which
 * `doc-lint` and `docs:check` therefore enforce instead of only reporting.
 * A documentation round adds its category here once every symbol in it
 * follows the template (docs/maintaining.md, "Reference comments").
 *
 * Each category lists the exported names of `@vestra-player/sdk` it covers:
 *
 * - `full`: modules and handles (types with methods). Required: a summary,
 *   `@remarks`, `@example`, `@since` and `@category <name>`.
 *   Each method declared on it: a summary, `@example`, `@since`, and
 *   `@throws` when it returns a Promise. Each property: a
 *   summary, and `@throws` when it is a Promise.
 * - `data`: plain data types (options, states, values). Required: a summary,
 *   `@since` and `@category <name>`; each field has a summary.
 *
 * In both, every `ts` code block of an `@example` must compile
 * (`docs:check` fails on it), and every `@example` must pass
 * `example-lead` and `stale-refs` (`doc-lint`; below).
 */
export const STRICT_CATEGORIES = {
  Plugin: {
    full: [
      "Plugin",
      "Scope",
      "Disposable",
      "MainWindow",
      "App",
      "Wire",
      "WireView",
      "WireCommands",
      "WireCommand",
    ],
    data: [
      "PluginError",
      "WindowState",
      "AppInfo",
      "SystemInfo",
      "DisplayInfo",
      "Json",
      "StopReason",
      "DisposeInfo",
      "PropertyWrite",
      "RowOp",
      "WireCommandOptions",
      "WireCommandState",
    ],
  },
  Testing: {
    full: [
      "TestHost",
      "startPlugin",
      "FakeWindow",
      "FakePanel",
      "FakeCommand",
      "FakeBarButton",
      "FakeProducer",
      "HostError",
    ],
    data: [
      "MESSAGE_LIMIT",
      "COMMAND_LIMITS",
      "MENU_IDS",
      "BAR_BUTTON_ICONS",
      "BAR_BUTTON_LIMITS",
      "BuiltinSubmenu",
      "BUILTIN_SUBMENUS",
      "BuiltinCommand",
      "BUILTIN_COMMANDS",
      "LOCALES",
      "LIST_SEPARATORS",
      "TEXT_LIMITS",
      "THEME_PALETTES",
      "BINDING_INPUTS",
      "OSD_LIMITS",
      "TIMELINE_LIMITS",
      "SESSION_STORAGE_LIMITS",
      "SECRET_LIMITS",
      "SUBTITLE_LIMITS",
      "VIDEO_PROCESSING_LIMITS",
      "FileDialogText",
      "MarkdownWire",
      "UI_VALUE_LIMITS",
      "IMAGE_LIMITS",
      "TRIGGER_LIMITS",
      "KeptTrigger",
    ],
  },
  UI: {
    full: [
      "Ui",
      "View",
      "Window",
      "Windows",
      "PanelSlot",
      "SidebarSlot",
      "Panel",
      "Appearance",
      "SettingsPage",
      "Settings",
      "BackdropSlot",
      "Panels",
      "Dialogs",
      "OsdPanel",
      "Osd",
      "I18n",
      "Drops",
    ],
    data: [
      "ImageRef",
      "MarkdownRef",
      "MarkdownOptions",
      "ImageOptions",
      "PropValue",
      "PropData",
      "Props",
      "ThemeId",
      "SettingsCategory",
      "SlotState",
      "SlotPanel",
      "LayoutPosition",
      "PanelState",
      "ConfirmOptions",
      "Locale",
      "LanguagePreference",
      "TemplateArgs",
      "Text",
      "TextList",
      "ListStyle",
      "TextArg",
      "TextValue",
      "TextError",
      "OsdPanelOptions",
      "OsdAction",
      "OsdShowOptions",
      "DropModifiers",
      "DropHandler",
    ],
  },
  Commands: {
    full: [
      "Commands",
      "Command",
      "Host",
      "Bindings",
      "When",
      "Condition",
      "Palette",
      "PaletteLead",
      "Trigger",
    ],
    data: [
      "CommandState",
      "Bindable",
      "MenuId",
      "BarButtonIcon",
      "ButtonNotice",
      "CommandButton",
      "CommandOptions",
      "HostAction",
      "BindingRef",
      "BindingInfo",
      "CommandRunOptions",
      "CommandRunResult",
      "CommandList",
      "CommandInfo",
      "PaletteLeadOptions",
      "PaletteLeadRun",
      "PositionRange",
      "TriggerEvent",
    ],
  },
  Playback: {
    full: [
      "Player",
      "Media",
      "Scrub",
      "Stream",
      "Timeline",
      "TimelineLayer",
      "Mpv",
      "StateStream",
    ],
    data: [
      "PlayerState",
      "AudioTrack",
      "AudioDevice",
      "Chapter",
      "Conditional",
      "StreamFrame",
      "StreamOptions",
      "StreamStartError",
      "SequenceProvider",
      "PlaybackStats",
      "MarkKind",
      "TimelineMark",
      "RangeStyle",
      "TimelineRange",
      "HostEvent",
      "EventPayloads",
      "EventPayload",
      "MpvValue",
      "CommandKeys",
      "PackageInfo",
      "WindowFacts",
      "WireMark",
      "WireRange",
      "WireRenderingReason",
      "WireSource",
      "WireTimeline",
      "WireUpscalingReason",
      "WireUpscalingState",
      "WireMotionState",
      "SourceEvent",
      "SourceEventPayloads",
      "FactEvent",
      "FactEventPayloads",
    ],
  },
  Services: {
    full: [
      "Storage",
      "JsonStore",
      "SessionStorage",
      "Secrets",
      "Clipboard",
      "System",
      "Tools",
      "Power",
      "Rendering",
    ],
    data: [
      "ToolResult",
      "RenderingState",
      "RenderingReason",
      "RenderingReasonCode",
      "RenderingMode",
      "RenderingPreference",
    ],
  },
  Subtitles: {
    full: ["Subtitles"],
    data: [
      "SubtitleTrack",
      "SubtitlesState",
      "SubtitleConditional",
      "SubtitleStyle",
    ],
  },
  Sources: {
    full: ["Resolvers", "Resolver"],
    data: [
      "ResolverOptions",
      "WebResolverOptions",
      "FileResolverOptions",
      "ResolvedStream",
      "ResolvedMedia",
    ],
  },
  Media: {
    full: ["MediaCapture", "Snapshot", "ExportJob", "MediaSources"],
    data: [
      "CaptureOptions",
      "ExportOptions",
      "ExportEncoding",
      "JobState",
      "SourceReference",
      "ExportPart",
      "PartsExportOptions",
      "ExportCheck",
    ],
  },
  Packages: {
    full: ["Packages", "PackageCandidate", "PackageChange"],
    data: [
      "PackageManifest",
      "PackageSource",
      "InstallOptions",
      "PackageChangeStatus",
      "PluginInfo",
      "PluginDisplay",
      "PluginWarning",
    ],
  },
  Processing: {
    full: [
      "VideoFilter",
      "AudioFilter",
      "VideoView",
      "RenderOptions",
      "VideoShaders",
      "VideoUpscaling",
      "VideoMotion",
    ],
    data: [
      "FilterStatus",
      "ViewSettings",
      "RenderSettings",
      "ConvolutionPlane",
      "VideoNode",
      "AudioNode",
      "UpscalingState",
      "UpscalingReason",
      "UpscalingReasonCode",
      "UpscalingDecodingCause",
      "UpscalingPlugin",
      "UpscalingVideoSize",
      "MotionEngine",
      "MotionMode",
      "MotionState",
      "MotionReason",
      "MotionReasonCode",
    ],
  },
};

/** Exported name → `{ category, kind }` for every strict declaration. */
export const strictDeclarations = new Map(
  Object.entries(STRICT_CATEGORIES).flatMap(([category, kinds]) =>
    Object.entries(kinds).flatMap(([kind, names]) =>
      names.map((name) => [name, { category, kind }]),
    ),
  ),
);

// ── Examples (docs/maintaining.md, "Examples in reference comments") ─────

/**
 * Ends the hidden setup of an `@example` code block (the convention of
 * TypeScript's twoslash): the lines above it are type checked by
 * `docs:check` but not shown on the site (scripts/typedoc-plugin.mjs), in
 * the documentation tree (scripts/docs-tree.mjs) or counted by `doc-lint`. In a block
 * without its own `import`/`export`, `docs:check` places them at module
 * level, so they may `import` and `declare` what the shown lines use.
 */
export const CUT = "// ---cut---";

/**
 * The lines of a code block's body, split at the first {@link CUT}, and how
 * many cut lines it has (`doc-lint` flags more than one).
 */
export function splitCut(body) {
  const lines = body.split("\n");
  const at = lines.findIndex((line) => line.trim() === CUT);
  const cuts = lines.filter((line) => line.trim() === CUT).length;
  return at < 0
    ? { hidden: [], visible: lines, cuts }
    : { hidden: lines.slice(0, at), visible: lines.slice(at + 1), cuts };
}

/** A fenced block (```` ```ts … ``` ````) without its hidden setup lines. */
export function withoutHidden(fenced) {
  const match = /^(\s*`{3,}[^\n]*\n)([\s\S]*?)(\n[ \t]*`{3,}\s*)$/.exec(fenced);
  if (!match) return fenced;
  const { visible } = splitCut(match[2]);
  return match[1] + visible.join("\n") + match[3];
}

/** The `example-lead` rule's numbers. */
export const EXAMPLE_RULES = {
  /** Words the title line (`@example Pause playback from a menu item`) needs at least. */
  titleWords: 3,
  /**
   * Words the lead needs at least: the prose between the title and the code,
   * a full sentence or more saying what the example does and how it works.
   */
  leadWords: 6,
  /** Shown non-blank code lines above which the code needs a comment. */
  explainAbove: 5,
  /**
   * The share of a declaration's methods that may use a reference marker
   * (`@example See Playback.play` with `{@link Playback.play}` below it)
   * instead of an example of their own, rounded down. One marker per
   * declaration is always allowed, so a handle with fewer than 5 methods
   * may still point one trivial sibling at another.
   */
  markerShare: 0.2,
};

/**
 * Names and ids examples must not use any more: removed from the player or
 * now owned by someone else. `stale-refs` checks every `@example` in src/
 * and every code block of README.md and docs/ against them.
 */
export const STALE_REFERENCES = [
  {
    pattern: /\bvestra\.nes\b/,
    why: "the built-in NES emulator left the player (SDK 1.5.28); it is the store plugin zysilm.vestranes",
  },
  {
    pattern: /\bid:\s*"nes"|extensions:\s*\[[^\]]*"\.?nes"/,
    why: "the store plugin VestraNES (zysilm.vestranes) owns .nes files; a resolver example would collide with it (`resolver-taken`); use a made-up format",
  },
  {
    pattern:
      /\.resolvers\.(?:fileTypes|onFileTypesChange)\b|\.commands\.onKeysChange\b|\.(?:timeline|appearance)\.onChange\b/,
    why: 'removed in SDK 1.7.6; use plugin.player.on("resolvers.fileTypes" | "commands.keys" | "timeline.changed" | "appearance.changed", …)',
  },
];

/**
 * Known violations of `example-lead` and `stale-refs` in the enforced
 * declarations when the rules were introduced (SDK 1.5.30), one entry per
 * problem: `<rule> <symbol>#<example number> <problem>` (`stale-refs`
 * entries have no problem id). They are reported as warnings; anything not
 * listed fails. An entry that no longer fails is itself an error, and
 * test/doc-baseline.test.ts pins the largest size the list may have, so it
 * only shrinks; the round that fixes a category removes its entries.
 */
export const EXAMPLE_BASELINE = new Set([]);
