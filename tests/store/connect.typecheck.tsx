import { connect } from "@/core/store";

interface TestProps {
    label: string;
    disabled?: boolean;
    onClick?: () => void;
}
interface StrictMenuProps {
    open: boolean;
    title: string;
    className?: string;
    onClose: () => void;
}

const StrictMenu = connect((_props: StrictMenuProps) => null,);

// Valid: static props.
<StrictMenu open={false} title="Navigation" onClose={() => {}}/>;

// Valid: bindings and events.
<StrictMenu title="Navigation" bindings={{ open: "mobileMenuOpen" }} events={{onClose: {action: "toggle", target: "mobileMenuOpen",}}}/>;

// Valid: all required props connected.
<StrictMenu bindings={{open: "mobileMenuOpen", title: "searchQuery",}} events={{onClose: {action: "toggle", target: "mobileMenuOpen",},}}/>;

// @ts-expect-error Missing required open prop.
<StrictMenu title="Navigation" onClose={() => {}} />;

// @ts-expect-error Missing required title prop.
<StrictMenu open={false} onClose={() => {}} />;

// @ts-expect-error Missing required onClose event.
<StrictMenu open={false} title="Navigation" />;

// @ts-expect-error Static prop and binding conflict.
<StrictMenu open={false} title="Navigation" onClose={() => {}} bindings={{ open: "mobileMenuOpen" }} />;

// @ts-expect-error Static callback and event conflict.
<StrictMenu open={false} title="Navigation" onClose={() => {}} events={{ onClose: { action: "toggle", target: "mobileMenuOpen" } }} />;


function TestComponent(_props: TestProps) {
    return null;
}

const Connected = connect(TestComponent);

// Valid static props
<Connected label="Hello" />;

// Valid bindings
<Connected bindings={{ label: "query" }} />;

// Valid events
<Connected label="Toggle" events={{onClick: {action: "toggle", target: "menuOpen",},}}/>;

// @ts-expect-error Unknown binding
<Connected bindings={{ unknown: "query" }} />;

// @ts-expect-error Callback cannot be bound
<Connected bindings={{ onClick: "query" }} />;

// @ts-expect-error Unknown event
<Connected events={{ onHover: { action: "reset", target: "query" } }} />;

// @ts-expect-error Label is not a callback
<Connected events={{ label: { action: "reset", target: "query" } }} />;

// @ts-expect-error Set requires an argument
<Connected events={{ onClick: { action: "set", target: "query" } }} />;

// @ts-expect-error Toggle does not accept arguments
<Connected events={{ onClick: { action: "toggle", target: "menuOpen", args: [{ source: "literal", value: true }] } }} />;

// @ts-expect-error Increment requires a numeric literal
<Connected events={{ onClick: { action: "increment", target: "counter", args: [{ source: "literal", value: "hello" }] } }} />;

// @ts-expect-error RemoveAt requires an argument
<Connected events={{ onClick: { action: "removeAt", target: "items" } }} />;