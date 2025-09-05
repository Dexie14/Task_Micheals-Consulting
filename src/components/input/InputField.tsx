import React, { forwardRef } from "react";
import { DateIcon } from "@/assets/svgComp/General";

interface InputProps {
  label?: string | any;
  name: string;
  type?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
  inputClassname?: string;
  error?: string;
  readOnly?: boolean;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  ref?: React.Ref<HTMLInputElement>;
  disabled?: boolean;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  min?: number | string;
  max?: number | string;
  step?: number | string;
}

const InputField = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      name,
      type = "text",
      placeholder,
      className,
      inputClassname,
      error,
      onBlur,
      value,
      readOnly,
      onChange,
      onFocus,
      disabled,
      inputProps,
      ...rest
    },
    ref
  ) => {
    const isDateInput = type === "date";

    return (
      <div className={`mb-4 ${className}`}>
        {label && (
          <label htmlFor={name} className="text-sm font-semibold ">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            id={name}
            name={name}
            type={type}
            onBlur={onBlur}
            onFocus={onFocus}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            readOnly={readOnly}
            ref={ref}
            {...inputProps}
            {...rest}
            className={`mt-2 w-full h-[50px] ${inputClassname} border border-borderColor bg-[#F2F2F2] placeholder:text-[#98a2b3] p-4 rounded-[8px] shadow-sm focus:outline-none focus:border-black text-sm ${
              error ? "border-red-500" : ""
            } ${isDateInput ? "appearance-none" : ""}`}
            disabled={disabled}
          />
          {isDateInput && (
            <DateIcon className="absolute right-4 top-[55%] translate-y-[-50%] pointer-events-none " />
          )}
        </div>
        {error && <span className="text-sm text-red-500 mt-1">{error}</span>}
      </div>
    );
  }
);

export default InputField;
