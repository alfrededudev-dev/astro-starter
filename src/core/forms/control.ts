import { createFormControl } from "react-hook-form";
import type { FieldValues } from "react-hook-form";
import type { FormOptions, FormControl } from "./types";

export function createForm<T extends FieldValues>(options: FormOptions<T>): FormControl<T> {
    return createFormControl<T>({
        mode: "onSubmit",
        reValidateMode: "onChange",
        ...options
    });
}