import { ReactNode } from "react";

const inputClasses =
  "w-full rounded-md border border-border-subtle bg-bg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none";

export function Field({
  label,
  htmlFor,
  error,
  children,
  optional = false,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold">
        {label}
        {optional && <span className="ml-1 font-normal text-muted-foreground">(opcional)</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-accent">{error}</p>}
    </div>
  );
}

export function TextInput(
  props: React.InputHTMLAttributes<HTMLInputElement>,
) {
  return <input className={inputClasses} {...props} />;
}

export function SelectInput({
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={inputClasses} {...props}>
      {children}
    </select>
  );
}

export function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-md border border-border-subtle bg-bg px-4 py-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-accent"
      />
      <span>{label}</span>
    </label>
  );
}

export function YesNoToggle({
  value,
  onChange,
  yesLabel = "Sí",
  noLabel = "No",
}: {
  value: boolean;
  onChange: (value: boolean) => void;
  yesLabel?: string;
  noLabel?: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {[
        { label: yesLabel, val: true },
        { label: noLabel, val: false },
      ].map((opt) => (
        <button
          key={opt.label}
          type="button"
          onClick={() => onChange(opt.val)}
          className={`rounded-md border px-4 py-3 font-semibold transition ${
            value === opt.val
              ? "border-accent bg-accent text-accent-foreground"
              : "border-border-subtle bg-bg text-foreground hover:border-accent"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
