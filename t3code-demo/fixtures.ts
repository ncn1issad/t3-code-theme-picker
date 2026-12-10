import {
  MessageId,
  ProjectId,
  ProviderInstanceId,
  RunId,
  ThreadId,
  TrimmedNonEmptyString,
  TurnItemId,
  type ModelSelection,
  type OrchestrationProjectShell,
  type OrchestrationV2Run,
  type OrchestrationV2TurnItem,
} from "@t3tools/contracts";
import * as DateTime from "effect/DateTime";
import {
  CLAUDE_PROVIDER,
  CODEX_PROVIDER,
  ENVIRONMENT_ID,
  type FakeThread,
} from "../../test/fakeEnvironment";

export const INITIAL_THREAD_ID = ThreadId.make("catppuccin-theme-polish");
export const INITIAL_DEMO_ROUTE = `/${ENVIRONMENT_ID}/${INITIAL_THREAD_ID}`;

export const DEMO_PROVIDERS = [CLAUDE_PROVIDER, CODEX_PROVIDER];

export const EXTRA_DEMO_PROJECTS: ReadonlyArray<Pick<OrchestrationProjectShell, "id" | "title">> = [
  {
    id: ProjectId.make("project-picker"),
    title: "t3-code-theme-picker",
  },
];

const CLAUDE_MODEL: ModelSelection = {
  instanceId: ProviderInstanceId.make("claudeAgent"),
  model: "claude-opus-4-6",
};

const CODEX_MODEL: ModelSelection = {
  instanceId: ProviderInstanceId.make("codex"),
  model: "gpt-5.4",
};

const T0 = DateTime.makeUnsafe("2026-03-17T19:12:00.000Z");
const T1 = DateTime.makeUnsafe("2026-03-17T19:12:18.000Z");
const T2 = DateTime.makeUnsafe("2026-03-17T19:12:42.000Z");

function itemBase(threadId: ThreadId, runId: RunId, id: string, ordinal: number, at = T1) {
  return {
    id: TurnItemId.make(id),
    threadId,
    runId,
    nodeId: null,
    providerThreadId: null,
    providerTurnId: null,
    nativeItemRef: null,
    parentItemId: null,
    ordinal,
    status: "completed" as const,
    title: null,
    startedAt: at,
    completedAt: at,
    updatedAt: at,
  };
}

function makeRun(
  threadId: ThreadId,
  id: string,
  ordinal: number,
  userMessageId: string,
  modelSelection: ModelSelection = CLAUDE_MODEL,
): OrchestrationV2Run {
  return {
    id: RunId.make(id),
    threadId,
    ordinal,
    providerInstanceId: modelSelection.instanceId,
    modelSelection,
    providerThreadId: null,
    userMessageId: MessageId.make(userMessageId),
    rootNodeId: null,
    activeAttemptId: null,
    status: "completed",
    requestedAt: T0,
    startedAt: T0,
    completedAt: T2,
    checkpointId: null,
    contextHandoffId: null,
  };
}

function userMessage(
  threadId: ThreadId,
  runId: RunId,
  id: string,
  ordinal: number,
  text: string,
): OrchestrationV2TurnItem {
  return {
    ...itemBase(threadId, runId, id, ordinal, T0),
    type: "user_message",
    messageId: MessageId.make(id),
    text,
    attachments: [],
    inputIntent: "turn_start",
    createdBy: "user",
    creationSource: "web",
  };
}

function assistantMessage(
  threadId: ThreadId,
  runId: RunId,
  id: string,
  ordinal: number,
  text: string,
): OrchestrationV2TurnItem {
  return {
    ...itemBase(threadId, runId, id, ordinal, T2),
    type: "assistant_message",
    messageId: MessageId.make(id),
    text,
    streaming: false,
  };
}

const mainRunId = RunId.make("run-theme-polish-1");
const contrastThreadId = ThreadId.make("verify-wcag-contrast");
const contrastRunId = RunId.make("run-contrast-1");
const syncThreadId = ThreadId.make("sync-56-flavors");
const syncRunId = RunId.make("run-sync-1");
const terminalThreadId = ThreadId.make("terminal-palette-audit");
const terminalRunId = RunId.make("run-terminal-1");

const SAMPLE_DIFF = [
  "--- a/themes/catppuccin-mocha-lavender.json",
  "+++ b/themes/catppuccin-mocha-lavender.json",
  "@@ -24,6 +24,8 @@",
  '     "border": "#45475a",',
  '     "input": "#313244",',
  '-    "focus": "#89b4fa",',
  '+    "focus": "#b4befe",',
  '     "accent": "#b4befe",',
  '+    "messageActionHover": "#c6cefe",',
  '     "accentForeground": "#1e1e2e",',
].join("\n");

export const DEMO_THREADS: ReadonlyArray<FakeThread> = [
  {
    id: INITIAL_THREAD_ID,
    title: "Catppuccin theme polish",
    modelSelection: CLAUDE_MODEL,
    runs: [makeRun(INITIAL_THREAD_ID, mainRunId, 1, "msg-user-1", CLAUDE_MODEL)],
    items: [
      userMessage(
        INITIAL_THREAD_ID,
        mainRunId,
        "msg-user-1",
        0,
        "Regenerate all 56 Catppuccin T3 Code themes from `t3-code.tera` and verify focus rings, sidebar hover states, and terminal contrast across dark and light variants.",
      ),
      {
        ...itemBase(INITIAL_THREAD_ID, mainRunId, "cmd-whiskers-1", 1, T1),
        type: "command_execution",
        title: "Generate themes with Whiskers",
        input: "whiskers t3-code.tera && node scripts/sync-themes.mjs",
        output:
          "Generated 56 theme files across Latte, Frappé, Macchiato, and Mocha.\n[sync-themes] Validated 61 color roles + scoped interaction CSS per theme.",
        exitCode: 0,
      },
      {
        ...itemBase(INITIAL_THREAD_ID, mainRunId, "file-change-1", 2, T1),
        type: "file_change",
        fileName: TrimmedNonEmptyString.make("themes/catppuccin-mocha-lavender.json"),
        additions: 2,
        deletions: 1,
        diffStr: SAMPLE_DIFF,
      },
      assistantMessage(
        INITIAL_THREAD_ID,
        mainRunId,
        "msg-assistant-1",
        3,
        [
          "Regenerated all **56 Catppuccin themes** (4 flavors × 14 accents) and verified every interactive role in T3 Code.",
          "",
          "### Summary of checks",
          "- **Surfaces & Chrome**: `canvas`, `sidebar`, `toolbar`, and `messageSurface` follow Crust → Mantle → Base layering.",
          "- **Scoped CSS interactions**: `--catppuccin-interaction` and `--catppuccin-sidebar-interaction` highlight hovered controls, active sidebar rows, and terminal tabs cleanly.",
          "- **Bundled light variant**: Frappé, Macchiato, and Mocha each ship matching Latte colors under `variants.light`.",
          "",
          "```json",
          "{",
          '  "id": "catppuccin-mocha-lavender",',
          '  "appearance": "dark",',
          '  "colors": {',
          '    "accent": "#b4befe",',
          '    "focus": "#b4befe",',
          '    "sidebarRowSelected": "#585b70",',
          '    "terminalCursor": "#b4befe"',
          "  }",
          "}",
          "```",
          "",
          "Use the flavor tabs, accent pills, or Dark/Light toggle above to test any combination live inside this workspace.",
        ].join("\n"),
      ),
    ],
  },
  {
    id: contrastThreadId,
    title: "Verify WCAG contrast ratios",
    modelSelection: CODEX_MODEL,
    runs: [makeRun(contrastThreadId, contrastRunId, 1, "msg-contrast-u1", CODEX_MODEL)],
    items: [
      userMessage(
        contrastThreadId,
        contrastRunId,
        "msg-contrast-u1",
        0,
        "Check contrast for `sidebarMutedForeground`, `placeholder`, and hover text in Latte.",
      ),
      assistantMessage(
        contrastThreadId,
        contrastRunId,
        "msg-contrast-a1",
        1,
        "All Latte text tokens meet **WCAG AA** (`>= 4.5:1`) against `canvas` (`#eff1f5`) and `sidebar` (`#dce0e8`), with `--catppuccin-sidebar-interaction` tuned darker for crisp hover legibility.",
      ),
    ],
  },
  {
    id: syncThreadId,
    title: "Sync 56 flavor JSONs",
    modelSelection: CLAUDE_MODEL,
    runs: [makeRun(syncThreadId, syncRunId, 1, "msg-sync-u1", CLAUDE_MODEL)],
    items: [
      userMessage(
        syncThreadId,
        syncRunId,
        "msg-sync-u1",
        0,
        "Make the upstream repo owner configurable in one file for the `catppuccin/t3-code` migration.",
      ),
      assistantMessage(
        syncThreadId,
        syncRunId,
        "msg-sync-a1",
        1,
        "Moved upstream settings into `theme-source.config.json`. Changing `owner` from `ncn1issad` to `catppuccin` updates both `scripts/sync-themes.mjs` and the raw GitHub links in the picker.",
      ),
    ],
  },
  {
    id: terminalThreadId,
    title: "Terminal cursor & selection tokens",
    modelSelection: CODEX_MODEL,
    runs: [makeRun(terminalThreadId, terminalRunId, 1, "msg-term-u1", CODEX_MODEL)],
    items: [
      userMessage(
        terminalThreadId,
        terminalRunId,
        "msg-term-u1",
        0,
        "Check `terminalBackground`, `terminalCursor`, and `terminalSelection` across all four flavors.",
      ),
      assistantMessage(
        terminalThreadId,
        terminalRunId,
        "msg-term-a1",
        1,
        "Verified `terminalBackground` uses Crust (`#11111b` in Mocha, `#dce0e8` in Latte) with accent-tinted `terminalCursor` and `Surface1` selection contrast.",
      ),
    ],
  },
];
