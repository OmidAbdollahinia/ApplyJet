import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import {
  ChevronInlineEndIcon,
  MissingEvidenceIcon,
  UploadIcon,
  VerifiedIcon,
} from "./icons";

export type FormOption = {
  value: string;
  label: string;
  description?: string;
};

type FieldCopy = {
  fa?: boolean;
  help?: string;
  error?: string;
  optional?: boolean;
  required?: boolean;
};

const marker = ({ fa, optional, required }: FieldCopy) =>
  optional ? (fa ? "اختیاری" : "Optional") : required ? (fa ? "الزامی" : "Required") : null;

function FieldMessage({ id, help, error }: { id: string; help?: string; error?: string }) {
  return (
    <span className={`form-message-slot ${error ? "error" : ""}`} id={id} aria-live="polite">
      {error ? <><MissingEvidenceIcon size={14} />{error}</> : help || "\u00a0"}
    </span>
  );
}

function FieldShell({
  id,
  label,
  children,
  fa,
  help,
  error,
  optional,
  required,
}: FieldCopy & { id: string; label: string; children: ReactNode }) {
  const fieldMarker = marker({ fa, optional, required });
  return (
    <div className={`form-field ${error ? "invalid" : ""}`}>
      <label className="form-label" htmlFor={id}>
        <span>{label}</span>
        {fieldMarker ? <em>{fieldMarker}</em> : null}
      </label>
      {children}
      <FieldMessage id={`${id}-message`} help={help} error={error} />
    </div>
  );
}

type TextFieldProps = FieldCopy & {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  type?: "text" | "email" | "number";
  inputMode?: InputHTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  min?: number;
  max?: number;
  step?: number;
};

export function TextField({ id, label, value, onChange, onBlur, placeholder, type = "text", inputMode, autoComplete, min, max, step, ...copy }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} {...copy}>
      <input
        className="form-control"
        id={id}
        name={id}
        type={type}
        inputMode={inputMode}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        min={min}
        max={max}
        step={step}
        required={copy.required}
        aria-invalid={Boolean(copy.error)}
        aria-describedby={`${id}-message`}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
    </FieldShell>
  );
}

export function TextAreaField({ id, label, value, onChange, onBlur, placeholder, rows = 4, ...copy }: Omit<TextFieldProps, "type" | "inputMode" | "min" | "max" | "step"> & { rows?: number }) {
  return (
    <FieldShell id={id} label={label} {...copy}>
      <textarea
        className="form-control form-textarea"
        id={id}
        name={id}
        value={value}
        placeholder={placeholder}
        rows={rows}
        required={copy.required}
        aria-invalid={Boolean(copy.error)}
        aria-describedby={`${id}-message`}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
    </FieldShell>
  );
}

export function SelectField({ id, label, value, options, onChange, onBlur, placeholder, ...copy }: FieldCopy & { id: string; label: string; value: string; options: FormOption[]; onChange: (value: string) => void; onBlur?: () => void; placeholder?: string }) {
  return (
    <FieldShell id={id} label={label} {...copy}>
      <select
        className="form-control form-select"
        id={id}
        name={id}
        value={value}
        required={copy.required}
        aria-invalid={Boolean(copy.error)}
        aria-describedby={`${id}-message`}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
      </select>
    </FieldShell>
  );
}

function ChoiceLegend({ label, fa, optional, required }: FieldCopy & { label: string }) {
  const fieldMarker = marker({ fa, optional, required });
  return <legend className="form-label"><span>{label}</span>{fieldMarker ? <em>{fieldMarker}</em> : null}</legend>;
}

export function SegmentedControl({ id, label, value, options, onChange, ...copy }: FieldCopy & { id: string; label: string; value: string; options: FormOption[]; onChange: (value: string) => void }) {
  return (
    <fieldset className={`form-field form-choice-field ${copy.error ? "invalid" : ""}`} aria-describedby={`${id}-message`} aria-required={copy.required}>
      <ChoiceLegend label={label} {...copy} />
      <div className="form-segmented">
        {options.map((option) => <label key={option.value}><input type="radio" name={id} value={option.value} checked={value === option.value} required={copy.required} onChange={() => onChange(option.value)} /><span>{option.label}</span></label>)}
      </div>
      <FieldMessage id={`${id}-message`} help={copy.help} error={copy.error} />
    </fieldset>
  );
}

export function CheckboxCards({ id, label, values, options, onChange, ...copy }: FieldCopy & { id: string; label: string; values: string[]; options: FormOption[]; onChange: (values: string[]) => void }) {
  const toggle = (option: string) => onChange(values.includes(option) ? values.filter((value) => value !== option) : [...values, option]);
  return (
    <fieldset className={`form-field form-choice-field ${copy.error ? "invalid" : ""}`} aria-describedby={`${id}-message`} aria-required={copy.required}>
      <ChoiceLegend label={label} {...copy} />
      <div className="form-card-options checkbox-options">
        {options.map((option) => <label key={option.value}><input type="checkbox" name={id} value={option.value} checked={values.includes(option.value)} onChange={() => toggle(option.value)} /><span><i aria-hidden="true" /> <strong>{option.label}</strong>{option.description ? <small>{option.description}</small> : null}</span></label>)}
      </div>
      <FieldMessage id={`${id}-message`} help={copy.help} error={copy.error} />
    </fieldset>
  );
}

export function RadioCards({ id, label, value, options, onChange, ...copy }: FieldCopy & { id: string; label: string; value: string; options: FormOption[]; onChange: (value: string) => void }) {
  return (
    <fieldset className={`form-field form-choice-field ${copy.error ? "invalid" : ""}`} aria-describedby={`${id}-message`} aria-required={copy.required}>
      <ChoiceLegend label={label} {...copy} />
      <div className="form-card-options radio-options">
        {options.map((option) => <label key={option.value}><input type="radio" name={id} value={option.value} checked={value === option.value} required={copy.required} onChange={() => onChange(option.value)} /><span><i aria-hidden="true" /><strong>{option.label}</strong>{option.description ? <small>{option.description}</small> : null}</span></label>)}
      </div>
      <FieldMessage id={`${id}-message`} help={copy.help} error={copy.error} />
    </fieldset>
  );
}

export function SwitchField({ id, label, checked, onChange, ...copy }: FieldCopy & { id: string; label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <div className={`form-field form-switch-field ${copy.error ? "invalid" : ""}`}>
      <label htmlFor={id}>
        <span><strong>{label}</strong>{copy.help ? <small>{copy.help}</small> : null}</span>
        <input id={id} name={id} type="checkbox" role="switch" checked={checked} aria-describedby={`${id}-message`} onChange={(event) => onChange(event.target.checked)} />
        <i aria-hidden="true" />
      </label>
      <FieldMessage id={`${id}-message`} error={copy.error} />
    </div>
  );
}

export function SliderField({ id, label, value, min, max, step = 1, minLabel, maxLabel, onChange, ...copy }: FieldCopy & { id: string; label: string; value: number; min: number; max: number; step?: number; minLabel: string; maxLabel: string; onChange: (value: number) => void }) {
  return (
    <FieldShell id={id} label={label} {...copy}>
      <div className="form-slider-wrap">
        <input id={id} name={id} type="range" min={min} max={max} step={step} value={value} aria-describedby={`${id}-message`} onChange={(event) => onChange(Number(event.target.value))} />
        <output htmlFor={id}>{value}</output>
        <div><small>{minLabel}</small><small>{maxLabel}</small></div>
      </div>
    </FieldShell>
  );
}

export function DateField(props: Omit<TextFieldProps, "type" | "inputMode" | "placeholder"> & { expectation?: string }) {
  const expectation = props.expectation ?? (props.fa ? "روز / ماه / سال" : "DD / MM / YYYY");
  return <TextField {...props} inputMode="numeric" placeholder={expectation} help={props.help ?? expectation} />;
}

export function UploadLikeField({ id, label, selected, onChange, ...copy }: FieldCopy & { id: string; label: string; selected: string; onChange: (value: string) => void }) {
  return (
    <div className="form-field upload-like-field">
      <span className="form-label"><span>{label}</span><em>{copy.fa ? "اختیاری" : "Optional"}</em></span>
      <div className="upload-like-control" id={id}>
        <UploadIcon size={20} />
        <span><strong>{selected || (copy.fa ? "هیچ فایل محلی انتخاب نشده" : "No local file selected")}</strong><small>{copy.fa ? "فقط نام فایل در این مرورگر شبیه‌سازی می‌شود؛ چیزی به سرور ارسال نمی‌شود." : "Only a filename is simulated in this browser; nothing is sent to a server."}</small></span>
        <button type="button" className="btn secondary" onClick={() => onChange(selected ? "" : "transcript-sample.pdf")}>{selected ? (copy.fa ? "پاک‌کردن" : "Clear") : (copy.fa ? "انتخاب نمونهٔ محلی" : "Choose local sample")}</button>
      </div>
      <FieldMessage id={`${id}-message`} help={copy.help} error={copy.error} />
    </div>
  );
}

export const ErrorSummary = forwardRef<HTMLDivElement, { title: string; errors: Record<string, string>; onSelect: (field: string) => void }>(function ErrorSummary({ title, errors, onSelect }, ref) {
  const entries = Object.entries(errors);
  if (!entries.length) return null;
  return (
    <div className="form-error-summary" role="alert" tabIndex={-1} ref={ref}>
      <MissingEvidenceIcon size={20} />
      <div><strong>{title}</strong><ul>{entries.map(([field, message]) => <li key={field}><button type="button" onClick={() => onSelect(field)}>{message}<ChevronInlineEndIcon size={13} /></button></li>)}</ul></div>
    </div>
  );
});

export function FormActionRow({ backLabel, continueLabel, savedLabel, backDisabled, onBack, onContinue, primaryIcon = false, submit = false }: { backLabel: string; continueLabel: string; savedLabel: string; backDisabled?: boolean; onBack: () => void; onContinue: () => void; primaryIcon?: boolean; submit?: boolean }) {
  return (
    <footer className="form-action-row">
      <button type="button" className="btn secondary" disabled={backDisabled} onClick={onBack}>{backLabel}</button>
      <span aria-live="polite"><VerifiedIcon size={14} />{savedLabel}</span>
      <button type={submit ? "submit" : "button"} className="btn primary" onClick={submit ? undefined : onContinue}>{continueLabel}{primaryIcon ? <ChevronInlineEndIcon size={16} /> : null}</button>
    </footer>
  );
}
