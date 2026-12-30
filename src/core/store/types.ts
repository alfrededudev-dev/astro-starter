export type StateValue = | string | number | boolean | null | StateValue[] | { [key: string]: StateValue };
export type PersistenceMode = | "none" | "session" | "local";
export type StateType = | "boolean" | "string" | "number" | "array" | "object" | "null";

type StateDefinitionBase = {
    persistence?: PersistenceMode;
};

export type StateDefinition =
    StateDefinitionBase & (| { type: "boolean"; default: boolean } | { type: "string"; default: string } | { type: "number"; default: number } | { type: "array"; default: StateValue[] }
    | { type: "object"; default: Record<string, StateValue>; }
    | { type: "null"; default: null }
    );

export type StateSchema = Record<string, StateDefinition>;

export type SiteState = Record<string, StateValue>;

export interface SiteStore {
    state: SiteState;
}

export type ActionName = | "set" | "toggle" | "increment" | "decrement" | "append" | "removeAt" | "clear" | "reset";

export type ActionArgument<T extends StateValue = StateValue> =
    | { source: "literal"; value: T }
    | { source: "event"; index: number }
    | { source: "state"; key: string };

type ActionTarget = {
    target: string;
};

export type ActionDefinition = ActionTarget & (
    | { action: "set" | "append"; args: [ActionArgument]; }
    | { action: "toggle" | "clear" | "reset"; args?: []; }
    | { action: "increment" | "decrement"; args?: [] | [ActionArgument<number>]; }
    | { action: "removeAt"; args: [ActionArgument<number>]; }
);

export type EventDefinition = | ActionDefinition | ActionDefinition[];

export type Bindings = Record<string, string>;

export type Events = Record<string, EventDefinition>;

export interface Connections {bindings?: Bindings;events?: Events;}

export type EventKeys<P extends object> = { [K in keyof P]-?: NonNullable<P[K]> extends (...args: any[]) => any ? K : never; }[keyof P] & string;

export type BindableKeys<P extends object> = { [K in keyof P]-?: [Exclude<P[K], undefined>] extends [StateValue] ? K : never; }[keyof P] & string;

export type ComponentBindings<P extends object> = Partial<Record<BindableKeys<P>, string>>;

export type ComponentEvents<P extends object> = Partial<Record<EventKeys<P>, EventDefinition>>;

export type ConnectableKeys<P extends object> = BindableKeys<P> | EventKeys<P>;

export type RequiredKeys<P extends object> = { [K in keyof P]-?: {} extends Pick<P, K> ? never : K; }[keyof P];

type StaticProp<P, K extends keyof P> = { [Key in K]-?: P[Key]; } & { bindings?: { [Key in K]?: never }; events?: { [Key in K]?: never }; };

type BoundProp<K extends PropertyKey> = { [Key in K]?: never; } & { bindings: { [Key in K]: string }; };

type EventProp<K extends PropertyKey> = { [Key in K]?: never; } & { events: { [Key in K]: EventDefinition }; };

type RequiredPropOption<P extends object, K extends keyof P, > =
    | StaticProp<P, K>
    | (K extends BindableKeys<P> ? BoundProp<K> : never)
    | (K extends EventKeys<P> ? EventProp<K> : never);

type RequiredPropConstraints<P extends object, K extends keyof P = RequiredKeys<P> & ConnectableKeys<P>, > = [K] extends [never]
    ? unknown
    : { [Key in K]: (props: RequiredPropOption<P, Key>,) => void; }[K] extends (props: infer R) => void ? R : never;

export type ConnectedProps<P extends object> =
    Omit<P, ConnectableKeys<P>> &
    Partial<Pick<P, ConnectableKeys<P>>> & {
    bindings?: ComponentBindings<P>;
    events?: ComponentEvents<P>;
} & RequiredPropConstraints<P>;