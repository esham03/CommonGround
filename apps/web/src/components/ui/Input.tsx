import React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export function Input({
  id,
  label,
  error,
  hint,
  className = "",
  ...props
}: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-xs font-medium tracking-wide text-[#D4F0FF]/85"
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={
          error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
        }
        className={`w-full rounded-xl border bg-[#D4F0FF]/[0.05] px-3.5 py-2.5 text-sm text-white backdrop-blur-md placeholder:text-slate-400/70 transition-all duration-200 focus:bg-[#D4F0FF]/[0.09] focus:outline-none focus:ring-2 ${
          error
            ? "border-[#E11D48]/70 focus:border-[#E11D48] focus:ring-[#E11D48]/25"
            : "border-[#D4F0FF]/15 focus:border-[#58B0E6]/80 focus:ring-[#58B0E6]/25"
        } disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
      {hint && !error && (
        <p id={`${inputId}-hint`} className="text-xs text-[#8ED4F7]/75">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="text-xs font-medium text-[#E11D48]"
        >
          {error}
        </p>
      )}
    </div>
  );
}
