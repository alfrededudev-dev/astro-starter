import type { FieldValues, UseFormProps } from "react-hook-form";
import type { createFormControl } from "react-hook-form";

export type FormOptions<T extends FieldValues> = UseFormProps<T>;
export type FormControl<T extends FieldValues> = ReturnType<typeof createFormControl<T>>;