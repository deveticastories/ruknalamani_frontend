"use client";

import { useId, useState } from "react";

type FormFieldProps = Omit<
  React.ComponentProps<"input">,
  "onInput" | "onBlur" | "onInvalid"
> & {
  label: string;
  name: string;
  /** Shown under the field when its value breaks `pattern` or `type`. */
  errorMessage?: string;
  /** Removes characters the field does not accept, while typing or pasting. */
  clean?: (value: string) => string;
};

/** Figma's text is under 10px, so these use standard, readable sizes instead. */
export const labelStyles =
  "block font-ui text-xs leading-4 font-bold tracking-[0.21px] text-gray-700 uppercase";

export const inputStyles =
  "w-full rounded-lg border border-gray-300 bg-white px-3 font-ui text-base text-black placeholder:text-black/50 focus:border-red-600 focus:outline-none xl:text-sm";

export function FormField({
  label,
  name,
  required,
  errorMessage,
  clean,
  // A required field needs more than spaces.
  pattern = required ? ".*\\S.*" : undefined,
  ...props
}: FormFieldProps) {
  const id = useId();
  const [error, setError] = useState<string | null>(null);

  const check = (input: HTMLInputElement) => {
    if (input.validity.valid) return setError(null);
    setError(
      input.value.trim() && errorMessage
        ? errorMessage
        : "Please fill in this field.",
    );
  };

  return (
    <div>
      <label htmlFor={id} className={labelStyles}>
        {label}
        {required && " *"}
      </label>
      <input
        id={id}
        name={name}
        required={required}
        pattern={pattern}
        maxLength={100}
        aria-invalid={error !== null}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-1.5 h-11 scroll-mt-12 aria-invalid:border-red-600 ${inputStyles}`}
        onInput={({ currentTarget: input }) => {
          const cleaned = clean?.(input.value) ?? input.value;
          if (cleaned !== input.value) input.value = cleaned;
          if (error) check(input);
        }}
        onBlur={({ currentTarget: input }) => {
          // Tabbing past an empty field is not a mistake yet.
          if (input.value || error) check(input);
        }}
        onInvalid={(event) => {
          // Replaces the browser's popup, which would also have moved the focus.
          event.preventDefault();
          const input = event.currentTarget;
          check(input);
          if (input.form?.querySelector(":invalid") === input) input.focus();
        }}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm leading-5 text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
