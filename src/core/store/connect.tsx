import { useMemo, type ComponentType } from "react";
import { useStore } from "zustand";
import { useShallow } from "zustand/react/shallow";
import { siteStore } from "./store";
import { resolveBindings } from "./bindings";
import { resolveEvents } from "./events";
import { usePersistence } from "./hooks";
import type {Bindings, Events, ConnectedProps,} from "./types";

const EMPTY_BINDINGS: Bindings = {};
const EMPTY_EVENTS: Events = {};

function validateConnections(props: object, bindings: Bindings, events: Events,): void {
    for (const prop of Object.keys(bindings)) {
        if (Object.hasOwn(props, prop)) throw new Error(`[Connect] Property "${prop}" has both a static value and a binding.`);
        if (Object.hasOwn(events, prop)) throw new Error(`[Connect] Property "${prop}" has both a binding and an event.`);
    }

    for (const event of Object.keys(events)) {
        if (Object.hasOwn(props, event)) throw new Error(`[Connect] Event "${event}" has both a callback and an action.`);
    }
}

export function connect<P extends object>(Component: ComponentType<P>,) {
    interface BoundProps {
        componentProps: Partial<P>;
        bindings: Bindings;
        eventProps: Record<string, unknown>;
    }

    function BoundComponent({componentProps, bindings, eventProps,}: BoundProps) {
        const boundProps = useStore(
            siteStore,
            useShallow(({ state }) => resolveBindings(state, bindings)),
        );

        return <Component {...({ ...componentProps, ...boundProps, ...eventProps,} as P)}/>;
    }

    function ConnectedComponent({bindings, events, ...props}: ConnectedProps<P>) {
        usePersistence();

        const resolvedBindings = (bindings ?? EMPTY_BINDINGS) as Bindings;

        const resolvedEvents = (events ?? EMPTY_EVENTS) as Events;

        if (import.meta.env.DEV) validateConnections(props, resolvedBindings, resolvedEvents,);

        const eventProps = useMemo(
            () => resolveEvents(resolvedEvents),
            [resolvedEvents],
        );

        const hasBindings = Object.keys(resolvedBindings).length > 0;

        if (!hasBindings) return ( <Component{...({...props, ...eventProps,} as P)}/>);

        return <BoundComponent componentProps={props as Partial<P>} bindings={resolvedBindings} eventProps={eventProps}/>;
    }

    ConnectedComponent.displayName = `Connect(${Component.displayName || Component.name || "Component"})`;

    return ConnectedComponent;
}