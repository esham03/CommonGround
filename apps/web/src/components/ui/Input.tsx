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
        className="block text-xs font-medium tracking-wide text-slate-300"
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={
          error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
        }
        className={`w-full rounded-xl border bg-white/[0.05] px-3.5 py-2.5 text-sm text-white backdrop-blur-md placeholder:text-slate-500 transition-all duration-200 focus:bg-white/[0.08] focus:outline-none focus:ring-2 ${
          error
            ? "border-red-400/60 focus:border-red-400 focus:ring-red-500/25"
            : "border-white/12 focus:border-sky-400/70 focus:ring-sky-500/20"
        } disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
      {hint && !error && (
        <p id={`${inputId}-hint`} className="text-xs text-slate-400">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="text-xs font-medium text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}
