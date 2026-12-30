import { actions } from "./actions";
import type {ActionArgument, ActionDefinition, Events,} from "./types";

type EventHandler = (...args: unknown[]) => void;

function resolveArgument(argument: ActionArgument, eventArgs: unknown[],): unknown {
    switch (argument.source) {
        case "literal":
            return argument.value;

        case "event":
            if (!Number.isInteger(argument.index) || argument.index < 0 || argument.index >= eventArgs.length)
                throw new Error(`[Events] Invalid event argument index: ` + argument.index);

            return eventArgs[argument.index];

        case "state":
            return actions.get(argument.key);

        default:
            throw new Error("[Events] Unknown argument source.");
    }
}

function validateArgs(args: unknown[], min: number, max = min, ): void {
    if (args.length < min || args.length > max) throw new Error("[Events] Invalid number of action arguments.");
}

function numberArg(value: unknown): number {
    if (typeof value !== "number" || !Number.isFinite(value)) throw new Error("[Events] Expected a finite number.");

    return value;
}

export function executeAction(definition: ActionDefinition, eventArgs: unknown[] = [],): void {
    const { action, target } = definition;

    const args = (definition.args ?? []).map(argument => resolveArgument(argument, eventArgs));

    switch (action) {
        case "set":
            validateArgs(args, 1);
            actions.set(target, args[0]);
            break;

        case "toggle":
            validateArgs(args, 0);
            actions.toggle(target);
            break;

        case "increment":
            validateArgs(args, 0, 1);
            actions.increment(target, args.length ? numberArg(args[0]) : 1,);
            break;

        case "decrement":
            validateArgs(args, 0, 1);
            actions.decrement(target, args.length ? numberArg(args[0]) : 1,);
            break;

        case "append":
            validateArgs(args, 1);
            actions.append(target, args[0]);
            break;

        case "removeAt":
            validateArgs(args, 1);
            actions.removeAt(target, numberArg(args[0]),);
            break;

        case "clear":
            validateArgs(args, 0);
            actions.clear(target);
            break;

        case "reset":
            validateArgs(args, 0);
            actions.reset(target);
            break;

        default:
            throw new Error(`[Events] Unknown action: "${action}".`);
    }
}

export function resolveEvents(events: Events,): Record<string, EventHandler> {
    return Object.fromEntries(
        Object.entries(events).map(
            ([event, definition]) => {
                const definitions = Array.isArray(definition) ? definition : [definition];

                const handler: EventHandler = (...args) => {
                    for (const action of definitions) {
                        executeAction(action, args);
                    }
                };

                return [event, handler];
            }
        )
    );
}