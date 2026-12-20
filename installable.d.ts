/**
 * Plugins downloaded from Anur's feed (Plugins and Git mock): standard ones,
 * signed by Anur, installed in a click and kept up to date by themselves.
 * Each is one ES module that exports `activate`; what it shows a person (its
 * settings and buttons) is declared in the feed, so Anur draws it, and the
 * module only does the work. Headless: types and checks, no I/O.
 */
import { z } from "zod";
import type { TaskTracker } from "./tracker.js";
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
export declare const RUNTIME_API = 7;
/**
 * A setting Anur draws for a plugin, per folder. With `panel`, it is set in
 * the plugin's panel only, and Settings doesn't list it a second time.
 */
export declare const PluginSetting: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"toggle">;
    key: z.ZodString;
    label: z.ZodString;
    detail: z.ZodOptional<z.ZodString>;
    panel: z.ZodOptional<z.ZodBoolean>;
    default: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"choice">;
    key: z.ZodString;
    label: z.ZodString;
    detail: z.ZodOptional<z.ZodString>;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
    }, z.core.$strip>>;
    panel: z.ZodOptional<z.ZodBoolean>;
    default: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"text">;
    key: z.ZodString;
    label: z.ZodString;
    detail: z.ZodOptional<z.ZodString>;
    panel: z.ZodOptional<z.ZodBoolean>;
    multiline: z.ZodOptional<z.ZodBoolean>;
    default: z.ZodString;
}, z.core.$strip>], "type">;
export type PluginSetting = z.infer<typeof PluginSetting>;
export declare const PanelPiece: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"text">;
    label: z.ZodOptional<z.ZodString>;
    value: z.ZodString;
    quiet: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"setting">;
    key: z.ZodString;
    needs: z.ZodOptional<z.ZodLiteral<"voice">>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"agent">;
    key: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"buttons">;
    buttons: z.ZodArray<z.ZodObject<{
        action: z.ZodString;
        label: z.ZodString;
        primary: z.ZodOptional<z.ZodBoolean>;
        icon: z.ZodOptional<z.ZodLiteral<"trash">>;
    }, z.core.$strip>>;
    note: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"steps">;
    steps: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        state: z.ZodEnum<{
            done: "done";
            now: "now";
            todo: "todo";
        }>;
        detail: z.ZodOptional<z.ZodString>;
        working: z.ZodOptional<z.ZodObject<{
            agent: z.ZodString;
            since: z.ZodNumber;
            doing: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    progress: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>, z.ZodObject<{
    agent: z.ZodString;
    since: z.ZodNumber;
    doing: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"working">;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"media">;
    kind: z.ZodEnum<{
        video: "video";
        audio: "audio";
        image: "image";
    }>;
    file: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"list">;
    title: z.ZodOptional<z.ZodString>;
    action: z.ZodString;
    remove: z.ZodOptional<z.ZodObject<{
        action: z.ZodString;
        label: z.ZodString;
    }, z.core.$strip>>;
    rows: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        detail: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>], "type">;
export type PanelPiece = z.infer<typeof PanelPiece>;
/** A whole panel: at most 24 pieces. */
export declare const PanelPieces: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"text">;
    label: z.ZodOptional<z.ZodString>;
    value: z.ZodString;
    quiet: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"setting">;
    key: z.ZodString;
    needs: z.ZodOptional<z.ZodLiteral<"voice">>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"agent">;
    key: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"buttons">;
    buttons: z.ZodArray<z.ZodObject<{
        action: z.ZodString;
        label: z.ZodString;
        primary: z.ZodOptional<z.ZodBoolean>;
        icon: z.ZodOptional<z.ZodLiteral<"trash">>;
    }, z.core.$strip>>;
    note: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"steps">;
    steps: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        state: z.ZodEnum<{
            done: "done";
            now: "now";
            todo: "todo";
        }>;
        detail: z.ZodOptional<z.ZodString>;
        working: z.ZodOptional<z.ZodObject<{
            agent: z.ZodString;
            since: z.ZodNumber;
            doing: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    progress: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>, z.ZodObject<{
    agent: z.ZodString;
    since: z.ZodNumber;
    doing: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"working">;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"media">;
    kind: z.ZodEnum<{
        video: "video";
        audio: "audio";
        image: "image";
    }>;
    file: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"list">;
    title: z.ZodOptional<z.ZodString>;
    action: z.ZodString;
    remove: z.ZodOptional<z.ZodObject<{
        action: z.ZodString;
        label: z.ZodString;
    }, z.core.$strip>>;
    rows: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        detail: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>], "type">>;
/**
 * Who answers a plugin's question, as an `agent` piece keeps it: the agent, and its choices by
 * the agent's own names. With no agent, the choices are for whichever agent a new chat runs on:
 * a plugin names its own starting choices this way, as its setting's default.
 */
export declare const AgentPick: z.ZodObject<{
    agent: z.ZodOptional<z.ZodString>;
    picks: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        value: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type AgentPick = z.infer<typeof AgentPick>;
/** An `agent` piece's kept text read back; null when nothing was picked, or it isn't one. */
export declare function readAgentPick(text: string | null | undefined): AgentPick | null;
/** The page in front in a folder's window: its path in the folder, and its text as saved. */
export type PluginPage = {
    path: string;
    read(): Promise<string>;
};
/** Where Anur runs plugins: its Mac and Windows apps, and the web map (in Connect). */
export declare const PluginPlatform: z.ZodEnum<{
    mac: "mac";
    windows: "windows";
    web: "web";
}>;
export type PluginPlatform = z.infer<typeof PluginPlatform>;
/** One plugin as the feed lists it. */
export declare const FeedPlugin: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    what: z.ZodString;
    version: z.ZodString;
    apiVersion: z.ZodNumber;
    platforms: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        mac: "mac";
        windows: "windows";
        web: "web";
    }>>>;
    icon: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<"standard">;
    file: z.ZodString;
    sha256: z.ZodString;
    settings: z.ZodDefault<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"toggle">;
        key: z.ZodString;
        label: z.ZodString;
        detail: z.ZodOptional<z.ZodString>;
        panel: z.ZodOptional<z.ZodBoolean>;
        default: z.ZodBoolean;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"choice">;
        key: z.ZodString;
        label: z.ZodString;
        detail: z.ZodOptional<z.ZodString>;
        choices: z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
        }, z.core.$strip>>;
        panel: z.ZodOptional<z.ZodBoolean>;
        default: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"text">;
        key: z.ZodString;
        label: z.ZodString;
        detail: z.ZodOptional<z.ZodString>;
        panel: z.ZodOptional<z.ZodBoolean>;
        multiline: z.ZodOptional<z.ZodBoolean>;
        default: z.ZodString;
    }, z.core.$strip>], "type">>>;
    personal: z.ZodDefault<z.ZodBoolean>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
    }, z.core.$strip>>>;
    openFrom: z.ZodDefault<z.ZodNullable<z.ZodObject<{
        label: z.ZodString;
    }, z.core.$strip>>>;
    tracker: z.ZodDefault<z.ZodNullable<z.ZodObject<{
        name: z.ZodString;
        icon: z.ZodString;
        place: z.ZodString;
    }, z.core.$strip>>>;
    panel: z.ZodDefault<z.ZodNullable<z.ZodObject<{
        name: z.ZodString;
        icon: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type FeedPlugin = z.infer<typeof FeedPlugin>;
export declare const Feed: z.ZodObject<{
    plugins: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        what: z.ZodString;
        version: z.ZodString;
        apiVersion: z.ZodNumber;
        platforms: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            mac: "mac";
            windows: "windows";
            web: "web";
        }>>>;
        icon: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<"standard">;
        file: z.ZodString;
        sha256: z.ZodString;
        settings: z.ZodDefault<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"toggle">;
            key: z.ZodString;
            label: z.ZodString;
            detail: z.ZodOptional<z.ZodString>;
            panel: z.ZodOptional<z.ZodBoolean>;
            default: z.ZodBoolean;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"choice">;
            key: z.ZodString;
            label: z.ZodString;
            detail: z.ZodOptional<z.ZodString>;
            choices: z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
            }, z.core.$strip>>;
            panel: z.ZodOptional<z.ZodBoolean>;
            default: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"text">;
            key: z.ZodString;
            label: z.ZodString;
            detail: z.ZodOptional<z.ZodString>;
            panel: z.ZodOptional<z.ZodBoolean>;
            multiline: z.ZodOptional<z.ZodBoolean>;
            default: z.ZodString;
        }, z.core.$strip>], "type">>>;
        personal: z.ZodDefault<z.ZodBoolean>;
        actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
        }, z.core.$strip>>>;
        openFrom: z.ZodDefault<z.ZodNullable<z.ZodObject<{
            label: z.ZodString;
        }, z.core.$strip>>>;
        tracker: z.ZodDefault<z.ZodNullable<z.ZodObject<{
            name: z.ZodString;
            icon: z.ZodString;
            place: z.ZodString;
        }, z.core.$strip>>>;
        panel: z.ZodDefault<z.ZodNullable<z.ZodObject<{
            name: z.ZodString;
            icon: z.ZodString;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type Feed = z.infer<typeof Feed>;
/** Whether `a` is a newer version than `b`. */
export declare function newer(a: string, b: string): boolean;
/** A program's result, as `run` gives it. */
export type RunResult = {
    code: number;
    stdout: string;
    stderr: string;
};
/** What a downloaded plugin may ask of Anur, for one open folder. */
export type PluginContext = {
    folder: string;
    /** The folder syncs through iCloud Drive. */
    inICloud: boolean;
    /** The person, as teammates see them. */
    person: {
        name: string;
        handle: string | null;
    };
    /** This folder's value of a declared setting, typed as the plugin declared it. */
    setting<T extends string | boolean>(key: string): T;
    setSetting(key: string, value: string | boolean): Promise<void>;
    /** Runs a program with the person's login PATH; never throws for a non-zero exit. */
    run(cmd: string, args: string[], opts?: {
        cwd?: string;
        timeoutMs?: number;
    }): Promise<RunResult>;
    /**
     * The plugin's item in the status bar, or null for none: its icon and a few
     * words, and what a click shows: lines about it and buttons for its actions.
     */
    status(s: PluginStatus | null): void;
    /**
     * What its panel shows, top to bottom, when its feed entry declares one; null
     * empties it. Pieces Anur can't draw are refused whole, and the panel keeps its last.
     */
    panel(pieces: PanelPiece[] | null): void;
    /** The page in front, or null when none is: a web page, the space, the system map. */
    page(): PluginPage | null;
    /** Hears when the page in front changes; returns the stop. */
    onPage(fn: (page: PluginPage | null) => void): () => void;
    /**
     * Anur's own voice (Settings → Voice), in the voice the person picked. `ready`
     * is false while it's off, still downloading, or where the app has none. `speak`
     * gives a line as a WAV, at most 600 characters a call, or null when it can't.
     */
    voice: {
        ready(): Promise<boolean>;
        speak(text: string): Promise<Uint8Array | null>;
    };
    /**
     * One question to the person's own agent, outside any chat: it may use no
     * tools and reads nothing but `text`. Its answer's text, or null when no
     * agent answered in time (three minutes unless `timeoutMs` says). `pick` is
     * what an `agent` piece kept: that agent answers, on those choices where it
     * still offers them. With none, the agent a new chat would run on.
     * `tokens` hears what the answer took in all, in and out, when the agent says.
     * `working` hears who answers once asked, and again once its answer starts coming.
     */
    ask(text: string, opts?: {
        timeoutMs?: number;
        pick?: string;
        tokens?: (count: number) => void;
        working?: (w: {
            agent: string;
            writing: boolean;
        }) => void;
    }): Promise<string | null>;
    /** A note to the person, once. */
    notify(text: string, tone?: "info" | "warn"): void;
    /** Runs `fn` every `ms`, at least 2 s, until the plugin stops; returns its own stop. */
    every(ms: number, fn: () => void | Promise<void>): () => void;
    /** Runs before Anur quits, given a few seconds. */
    onQuit(fn: () => Promise<void>): void;
    /** The folder's files changed outside Anur, as a pull does: Anur reads them again. */
    filesChanged(): void;
    /**
     * One secret of the plugin's, such as a sign-in's tokens: kept on this Mac,
     * encrypted with its Keychain, never in the folder. One for the plugin,
     * whichever folder asks. Null clears it.
     */
    secret: {
        get(): Promise<string | null>;
        set(value: string | null): Promise<void>;
    };
    /** Opens a web address in the person's browser, as a sign-in does. */
    openExternal(url: string): Promise<void>;
    /** Moves a file or folder to the Trash, where it can be put back; rejects where there's none. */
    trash(file: string): Promise<void>;
    /**
     * Optional, from apps that have it: hears notices said live on a channel of Anur's
     * backend, such as `/linear/<workspace>/*` when a webhook says an issue changed. A
     * notice says what happened, never content. Returns the stop.
     */
    subscribe?(channel: string, onNotice: (notice: unknown) => void): () => void;
};
/** A plugin's item in the status bar and the panel a click opens. */
export type PluginStatus = {
    text: string;
    /** "ok", "busy" or "warn": how it's drawn. */
    tone?: "ok" | "busy" | "warn";
    /** The panel's lines, such as the repo and when it last synced. */
    lines?: {
        label: string;
        value: string;
        href?: string;
    }[];
    /** The panel's buttons, by the action each runs. */
    actions?: {
        id: string;
        label: string;
    }[];
};
/** A folder another place offers, as Open from GitHub lists them. */
export type OpenFromItem = {
    id: string;
    label: string;
    detail: string;
};
/** What a plugin's `activate` returns. */
export type PluginInstance = {
    /** Each action by id; a list's row passes its id. */
    actions?: Record<string, (arg?: string) => Promise<string | undefined>>;
    /** Called when one of its settings changed in this folder. */
    settingsChanged?: () => void;
    /** The task tracker it connects, when its feed entry declares one. */
    tracker?: TaskTracker;
    stop?: () => void | Promise<void>;
};
/** What a plugin offering `openFrom` exports beside `activate`. */
export type OpenFrom = {
    list(run: PluginContext["run"]): Promise<OpenFromItem[]>;
    /** Clones the item into `dest`; resolves with an error to show, or null. */
    open(run: PluginContext["run"], id: string, dest: string): Promise<string | null>;
};
