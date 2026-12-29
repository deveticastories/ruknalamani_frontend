import { useId } from "react";

type FormFieldProps = React.ComponentProps<"input"> & {
  label: string;
  name: string;
};

/** Figma's text is under 10px, so it is only used on wide screens; smaller screens get a readable size. */
export const labelStyles =
  "block font-ui text-[11px] leading-4 font-bold tracking-[0.21px] text-gray-700 uppercase xl:text-[8.44px] xl:leading-[11.44px]";

export const inputStyles =
  "w-full rounded-[8.58px] border-[0.72px] border-gray-200 bg-white px-3 font-ui text-base text-black placeholder:text-black/50 focus:border-red-600 focus:outline-none xl:text-[10.01px] xl:placeholder:text-[9.65px]";

export function FormField({ label, name, required, ...props }: FormFieldProps) {
  const id = useId();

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
        className={`mt-[5.72px] h-11 xl:h-[32.89px] ${inputStyles}`}
        {...props}
      />
    </div>
  );
}
