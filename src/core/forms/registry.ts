const forms = new Map<string, unknown>();

function assertClient(): void {
    if (import.meta.env.SSR) throw new Error("[Forms] Registry is client-only.");
}

export function getFormInstance<T>(instanceId: string, factory: () => T): T {
    assertClient();

    if (forms.has(instanceId)) return forms.get(instanceId) as T;

    const form = factory();
    forms.set(instanceId, form);

    return form;
}

export function removeFormInstance(instanceId: string): void {
    assertClient();
    forms.delete(instanceId);
}

export function clearFormInstances(): void {
    assertClient();
    forms.clear();
}