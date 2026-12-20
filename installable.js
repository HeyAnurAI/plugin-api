/**
 * Plugins downloaded from Anur's feed (Plugins and Git mock): standard ones,
 * signed by Anur, installed in a click and kept up to date by themselves.
 * Each is one ES module that exports `activate`; what it shows a person (its
 * settings and buttons) is declared in the feed, so Anur draws it, and the
 * module only does the work. Headless: types and checks, no I/O.
 */
import { z } from "zod";
/**
 * The version of what a downloaded plugin may ask of Anur. 2 added task
 * trackers: `tracker` in the feed and from `activate`, and the context's
 * `secret` and `openExternal`. 3 added a panel on the left: `panel` in the
 * feed, and the context's `panel`, `page` and `onPage`. 4 added the context's
 * `voice` and `ask`, and a panel setting that `needs` voice. 5 added who
 * answers `ask` (the panel's `agent` piece and `ask`'s `pick`), and a text
 * setting of several lines. 6 added the context's `trash`, `ask`'s `tokens`,
 * a list row's `remove`, a button's `icon`, buttons' `note` and a quiet text.
 * 7 added `ask`'s `working`, and the agent at work in a panel: a step's
 * `working` and a `working` piece.
 */
export const RUNTIME_API = 7;
/**
 * A setting Anur draws for a plugin, per folder. With `panel`, it is set in
 * the plugin's panel only, and Settings doesn't list it a second time.
 */
export const PluginSetting = z.discriminatedUnion("type", [
    z.object({
        type: z.literal("toggle"),
        key: z.string(),
        label: z.string(),
        detail: z.string().optional(),
        panel: z.boolean().optional(),
        default: z.boolean(),
    }),
    z.object({
        type: z.literal("choice"),
        key: z.string(),
        label: z.string(),
        detail: z.string().optional(),
        choices: z.array(z.object({ value: z.string(), label: z.string() })).min(1),
        panel: z.boolean().optional(),
        default: z.string(),
    }),
    z.object({
        type: z.literal("text"),
        key: z.string(),
        label: z.string(),
        detail: z.string().optional(),
        panel: z.boolean().optional(),
        /** Drawn as a box of a few lines, for a sentence or two the person writes. */
        multiline: z.boolean().optional(),
        default: z.string(),
    }),
]);
/**
 * One piece of a plugin's panel (Mock - Plugin Panel on the Left): the plugin
 * says what each is and Anur draws it, top to bottom.
 */
/**
 * The agent at work, drawn as a chat draws it: the agent's mark (`agent` as `ask`'s
 * `working` said it), what it's doing ("Thinking…" when left out) and the seconds
 * since `since` (ms since 1970).
 */
const Working = z.object({
    agent: z.string().max(40),
    since: z.number(),
    doing: z.string().min(1).max(40).optional(),
});
export const PanelPiece = z.discriminatedUnion("type", [
    /** A line of words, under a small label when it has one. */
    z.object({
        type: z.literal("text"),
        label: z.string().max(80).optional(),
        value: z.string().max(400),
        /** Drawn small and grey, as a note about what's above it. */
        quiet: z.boolean().optional(),
    }),
    /**
     * One of the plugin's declared settings, drawn as Settings draws it. With
     * `needs`, it's drawn off until voice is on, and a press opens Settings → Voice.
     */
    z.object({
        type: z.literal("setting"),
        key: z.string().max(60),
        needs: z.literal("voice").optional(),
    }),
    /**
     * Who answers `ask`: the agent and its model, effort and the rest, drawn as
     * a chat's own picker. What's picked is kept under the text setting `key`,
     * for the plugin to hand to `ask` as `pick`; empty is the agent a new chat
     * would run on, as it comes.
     */
    z.object({ type: z.literal("agent"), key: z.string().max(60) }),
    /** Buttons in a row, each running an action; `primary` is the one to press. */
    z.object({
        type: z.literal("buttons"),
        buttons: z
            .array(z.object({
            action: z.string().max(60),
            label: z.string().min(1).max(40),
            primary: z.boolean().optional(),
            /** Drawn as this icon alone, its label said on hover and to screen readers. */
            icon: z.literal("trash").optional(),
        }))
            .min(1)
            .max(3),
        /** A few quiet words beside the buttons, such as what a press will cost. */
        note: z.string().max(40).optional(),
    }),
    /**
     * Work under way: each step's state, and how far along the whole is, 0 to 1.
     * A step's `working` shows the agent at work under it.
     */
    z.object({
        type: z.literal("steps"),
        steps: z
            .array(z.object({
            label: z.string().min(1).max(60),
            state: z.enum(["done", "now", "todo"]),
            detail: z.string().max(40).optional(),
            working: Working.optional(),
        }))
            .max(12),
        progress: z.number().min(0).max(1).optional(),
    }),
    /** The agent at work, where the plugin puts it, as a chat shows it. */
    Working.extend({ type: z.literal("working") }),
    /** A file the plugin made, played or shown in the panel: its full path on this Mac. */
    z.object({
        type: z.literal("media"),
        kind: z.enum(["video", "audio", "image"]),
        file: z.string().min(1).max(1024),
        label: z.string().max(80).optional(),
    }),
    /** Rows under a title; a press runs `action` with the row's id. */
    z.object({
        type: z.literal("list"),
        title: z.string().max(60).optional(),
        action: z.string().max(60),
        /** A trash icon on each row, shown on hover: a press runs `action` with the row's id. */
        remove: z.object({ action: z.string().max(60), label: z.string().min(1).max(40) }).optional(),
        rows: z
            .array(z.object({
            id: z.string().min(1).max(400),
            label: z.string().min(1).max(120),
            detail: z.string().max(60).optional(),
        }))
            .max(100),
    }),
]);
/** A whole panel: at most 24 pieces. */
export const PanelPieces = z.array(PanelPiece).max(24);
/**
 * Who answers a plugin's question, as an `agent` piece keeps it: the agent, and its choices by
 * the agent's own names. With no agent, the choices are for whichever agent a new chat runs on:
 * a plugin names its own starting choices this way, as its setting's default.
 */
export const AgentPick = z.object({
    agent: z.string().min(1).max(40).optional(),
    picks: z.array(z.object({ id: z.string().max(100), value: z.string().max(200) })).max(8),
});
/** An `agent` piece's kept text read back; null when nothing was picked, or it isn't one. */
export function readAgentPick(text) {
    if (!text)
        return null;
    try {
        const read = AgentPick.safeParse(JSON.parse(text));
        return read.success ? read.data : null;
    }
    catch {
        return null;
    }
}
/** Where Anur runs plugins: its Mac and Windows apps, and the web map (in Connect). */
export const PluginPlatform = z.enum(["mac", "windows", "web"]);
/** One plugin as the feed lists it. */
export const FeedPlugin = z.object({
    id: z.string().regex(/^[a-z][a-z0-9-]{1,40}$/),
    name: z.string().min(1).max(60),
    what: z.string().min(1).max(300),
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    apiVersion: z.number().int().min(1),
    /** Where it runs (Mock - Plugin Platforms); left out, everywhere. Elsewhere it never starts. */
    platforms: z.array(PluginPlatform).min(1).optional(),
    /** Its card's icon in Settings, from Anur's own set; else its panel's, its tracker's or its id. */
    icon: z.string().max(40).optional(),
    /** "standard": made by Anur. Community plugins come later. */
    kind: z.literal("standard"),
    /** The module's file, next to the feed, and its SHA-256 in hex. */
    file: z.string().regex(/^[\w.-]+\.mjs$/),
    sha256: z.string().regex(/^[a-f0-9]{64}$/),
    settings: z.array(PluginSetting).default([]),
    /**
     * Its settings are the person's own, such as how they like a video: kept on
     * this Mac, never with the folder, and never offered to teammates.
     */
    personal: z.boolean().default(false),
    /** Buttons in its settings, by the action they run. */
    actions: z.array(z.object({ id: z.string(), label: z.string() })).default([]),
    /** A way to open a folder from elsewhere, such as "Open from GitHub". */
    openFrom: z.object({ label: z.string() }).nullable().default(null),
    /**
     * A task tracker it connects (tracker.ts): its name on the map ("Create
     * Linear issue"), its mark among Anur's service icons, and what it calls
     * the place a new issue goes ("team", "project").
     */
    tracker: z
        .object({
        name: z.string().min(1).max(40),
        icon: z.string().max(40),
        place: z.string().min(1).max(20),
    })
        .nullable()
        .default(null),
    /**
     * A panel of its own on the left: its name, and its icon on the ribbon from
     * Anur's own set ("video"), any other name drawing the plain one.
     */
    panel: z
        .object({ name: z.string().min(1).max(40), icon: z.string().max(40) })
        .nullable()
        .default(null),
});
export const Feed = z.object({ plugins: z.array(FeedPlugin) });
/** Whether `a` is a newer version than `b`. */
export function newer(a, b) {
    const pa = a.split(".").map(Number);
    const pb = b.split(".").map(Number);
    for (let i = 0; i < 3; i++)
        if ((pa[i] ?? 0) !== (pb[i] ?? 0))
            return (pa[i] ?? 0) > (pb[i] ?? 0);
    return false;
}
