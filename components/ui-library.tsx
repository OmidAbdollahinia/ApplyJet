"use client";

import {
  Component,
  cloneElement,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type ReactElement,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import {
  AmbiguousIcon,
  ApplicationStatusIcon,
  ChevronInlineEndIcon,
  CloseIcon,
  EvidenceIcon,
  FutureIcon,
  HumanReviewIcon,
  MissingEvidenceIcon,
  MoreIcon,
  RiskIcon,
  SimulatedIcon,
  SourceExternalIcon,
  VerifiedIcon,
  WarningIcon,
} from "./icons";

export type ButtonVariant = "primary" | "secondary" | "quiet" | "destructive" | "link";
export type ButtonSize = "small" | "medium" | "large";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingLabel?: string;
  leadingIcon?: ReactNode;
};

export function Button({ children, variant = "secondary", size = "medium", loading = false, loadingLabel = "Loading", leadingIcon, disabled, ...props }: ButtonProps) {
  return (
    <button {...props} className={`ui-button ${variant} ${size}`} disabled={disabled || loading} aria-busy={loading || undefined}>
      <span className="ui-button-content">{loading ? <span className="ui-spinner" aria-hidden="true" /> : leadingIcon}<span>{children}</span></span>
      {loading ? <span className="sr-only">{loadingLabel}</span> : null}
    </button>
  );
}

export function Tooltip({ label, children }: { label: string; children: ReactElement<{ "aria-describedby"?: string }> }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const timer = useRef<number | null>(null);
  const cancelTimer = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  };
  const delayedOpen = () => {
    cancelTimer();
    timer.current = window.setTimeout(() => setOpen(true), 400);
  };
  const close = () => { cancelTimer(); setOpen(false); };
  const trigger = cloneElement(children, { "aria-describedby": open ? id : children.props["aria-describedby"] });
  return (
    <span className="ui-tooltip-anchor" onMouseEnter={delayedOpen} onMouseLeave={close} onFocus={() => { cancelTimer(); setOpen(true); }} onBlur={close} onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
      {trigger}
      {open ? <span className="ui-tooltip" role="tooltip" id={id}>{label}</span> : null}
    </span>
  );
}

export function IconButton({ label, tooltip, icon, destructive = false, disabled = false, onClick }: { label: string; tooltip?: string; icon: ReactNode; destructive?: boolean; disabled?: boolean; onClick?: () => void }) {
  const button = <button type="button" className={`ui-icon-button ${destructive ? "destructive" : ""}`} aria-label={label} disabled={disabled} onClick={onClick}>{icon}</button>;
  return tooltip ? <Tooltip label={tooltip}>{button}</Tooltip> : button;
}

export type CardVariant = "flat" | "bordered" | "raised" | "selected" | "dark" | "tinted";

export function Card({ variant = "bordered", children, href, linkLabel, selectedLabel = "Selected", action }: { variant?: CardVariant; children: ReactNode; href?: string; linkLabel?: string; selectedLabel?: string; action?: ReactNode }) {
  return (
    <article className={`ui-card ${variant}`}>
      {variant === "selected" ? <span className="ui-selected-label"><VerifiedIcon size={13} />{selectedLabel}</span> : null}
      <div className="ui-card-content">{children}</div>
      {href ? <a className="ui-stretched-link" href={href} aria-label={linkLabel} /> : null}
      {action ? <div className="ui-card-action">{action}</div> : null}
    </article>
  );
}

export type BadgeType = "neutral" | "current" | "verified" | "attention" | "risk" | "future" | "simulated";
const badgeIcons: Partial<Record<BadgeType, ReactNode>> = {
  current: <ApplicationStatusIcon size={14} />, verified: <VerifiedIcon size={14} />, attention: <WarningIcon size={14} />,
  risk: <RiskIcon size={14} />, future: <FutureIcon size={14} />, simulated: <SimulatedIcon size={14} />,
};

export function Badge({ type = "neutral", compact = false, children }: { type?: BadgeType; compact?: boolean; children: ReactNode }) {
  return <span className={`ui-badge ${type} ${compact ? "compact" : ""}`}>{badgeIcons[type]}<span>{children}</span></span>;
}

export type AlertType = "information" | "success" | "warning" | "error" | "human-review" | "demo";
const alertIcons: Record<AlertType, ReactNode> = {
  information: <EvidenceIcon size={20} />, success: <VerifiedIcon size={20} />, warning: <WarningIcon size={20} />,
  error: <MissingEvidenceIcon size={20} />, "human-review": <HumanReviewIcon size={20} />, demo: <SimulatedIcon size={20} />,
};

export function Alert({ type = "information", title, message, action, dismissLabel, onDismiss }: { type?: AlertType; title: string; message: string; action?: ReactNode; dismissLabel?: string; onDismiss?: () => void }) {
  return (
    <section className={`ui-alert ${type}`} role={type === "error" ? "alert" : "status"}>
      <span className="ui-alert-icon">{alertIcons[type]}</span><div><strong>{title}</strong><p>{message}</p>{action ? <div>{action}</div> : null}</div>
      {dismissLabel && onDismiss ? <IconButton label={dismissLabel} tooltip={dismissLabel} icon={<CloseIcon size={16} />} onClick={onDismiss} /> : null}
    </section>
  );
}

export type MenuItem = { id: string; label: string; selected?: boolean; destructive?: boolean; disabled?: boolean };

export function Menu({ label, items, onSelect }: { label: string; items: MenuItem[]; onSelect?: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const close = () => { setOpen(false); triggerRef.current?.focus(); };
  const move = (index: number) => {
    const bounded = (index + items.length) % items.length;
    setActive(bounded);
    itemRefs.current[bounded]?.focus();
  };
  const onMenuKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") { event.preventDefault(); move(active + 1); }
    else if (event.key === "ArrowUp") { event.preventDefault(); move(active - 1); }
    else if (event.key === "Home") { event.preventDefault(); move(0); }
    else if (event.key === "End") { event.preventDefault(); move(items.length - 1); }
    else if (event.key === "Escape") { event.preventDefault(); close(); }
  };
  const openMenu = (index = 0) => {
    setOpen(true); setActive(index); window.requestAnimationFrame(() => itemRefs.current[index]?.focus());
  };
  return (
    <div className="ui-menu-wrap">
      <button ref={triggerRef} type="button" className="ui-menu-trigger" aria-haspopup="menu" aria-expanded={open} onClick={() => open ? close() : openMenu()} onKeyDown={(event) => { if (event.key === "ArrowDown") { event.preventDefault(); openMenu(0); } if (event.key === "ArrowUp") { event.preventDefault(); openMenu(items.length - 1); } }}>{label}<MoreIcon size={16} /></button>
      {open ? <div className="ui-menu" role="menu" aria-label={label} onKeyDown={onMenuKey}>{items.map((item, index) => <button ref={(node) => { itemRefs.current[index] = node; }} type="button" role="menuitemradio" aria-checked={Boolean(item.selected)} disabled={item.disabled} className={item.destructive ? "destructive" : ""} onClick={() => { onSelect?.(item.id); close(); }} key={item.id}><span>{item.label}</span>{item.selected ? <VerifiedIcon size={14} /> : null}</button>)}</div> : null}
    </div>
  );
}

const focusableSelector = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function useOverlayKeyboard(open: boolean, container: React.RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const root = container.current;
    root?.querySelector<HTMLElement>(focusableSelector)?.focus();
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); onClose(); previous?.focus(); return; }
      if (event.key !== "Tab" || !root) return;
      const items = Array.from(root.querySelectorAll<HTMLElement>(focusableSelector));
      if (!items.length) return;
      const first = items[0]; const last = items.at(-1)!;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [container, onClose, open]);
}

export type DialogSize = "small" | "medium" | "large";
export function Dialog({ open, size = "small", title, description, children, footer, closeLabel, onClose }: { open: boolean; size?: DialogSize; title: string; description: string; children?: ReactNode; footer?: ReactNode; closeLabel: string; onClose: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  useOverlayKeyboard(open, ref, onClose);
  if (!open) return null;
  return <div className="ui-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section ref={ref} className={`ui-dialog ${size}`} role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descriptionId}><header><div><h2 id={titleId}>{title}</h2><p id={descriptionId}>{description}</p></div><IconButton label={closeLabel} tooltip={closeLabel} icon={<CloseIcon size={18} />} onClick={onClose} /></header><div className="ui-dialog-body">{children}</div>{footer ? <footer>{footer}</footer> : null}</section></div>;
}

export type DrawerSize = "inspector" | "evidence";
export function Drawer({ open, size = "inspector", title, closeLabel, children, onClose }: { open: boolean; size?: DrawerSize; title: string; closeLabel: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const titleId = useId();
  useOverlayKeyboard(open, ref, onClose);
  if (!open) return null;
  return <div className="ui-overlay drawer-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><aside ref={ref} className={`ui-drawer ${size}`} role="dialog" aria-modal="true" aria-labelledby={titleId}><header><h2 id={titleId}>{title}</h2><IconButton label={closeLabel} tooltip={closeLabel} icon={<CloseIcon size={18} />} onClick={onClose} /></header><div>{children}</div></aside></div>;
}

export type TabItem = { id: string; label: string; panel: ReactNode };
export function Tabs({ label, items, selected, onChange }: { label: string; items: TabItem[]; selected: string; onChange: (id: string) => void }) {
  const current = items.find((item) => item.id === selected) ?? items[0];
  const baseId = useId();
  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : event.key === 'ArrowRight' ? (index + 1) % items.length : (index - 1 + items.length) % items.length;
    onChange(items[next].id);
    document.getElementById(`${baseId}-tab-${items[next].id}`)?.focus();
  };
  return <div className="ui-tabs"><div role="tablist" aria-label={label}>{items.map((item, index) => <button id={`${baseId}-tab-${item.id}`} type="button" role="tab" aria-selected={item.id === current.id} aria-controls={`${baseId}-panel-${item.id}`} tabIndex={item.id === current.id ? 0 : -1} onClick={() => onChange(item.id)} onKeyDown={(event) => onKey(event, index)} key={item.id}>{item.label}</button>)}</div><section role="tabpanel" id={`${baseId}-panel-${current.id}`} aria-labelledby={`${baseId}-tab-${current.id}`}>{current.panel}</section></div>;
}

export function Table({ label, headers, rows, compact = false, sticky = false }: { label: string; headers: { label: string; numeric?: boolean }[]; rows: ReactNode[][]; compact?: boolean; sticky?: boolean }) {
  return <div className="ui-table-scroll" tabIndex={0}><table className={`ui-table ${compact ? "compact" : ""} ${sticky ? "sticky" : ""}`}><caption className="sr-only">{label}</caption><thead><tr>{headers.map((header) => <th className={header.numeric ? "numeric" : ""} scope="col" key={header.label}>{header.label}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td className={headers[cellIndex]?.numeric ? "numeric" : ""} key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

export function LinearProgress({ label, value, max = 100 }: { label: string; value: number; max?: number }) {
  const percentage = Math.round((value / max) * 100);
  return <div className="ui-linear-progress"><div><span>{label}</span><strong>{value} / {max}</strong></div><span role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}><i style={{ inlineSize: `${percentage}%` }} /></span></div>;
}

export function JourneyProgress({ stages, current }: { stages: string[]; current: number }) {
  return <ol className="ui-journey-progress" aria-label="Journey progress">{stages.map((stage, index) => <li className={index < current ? "complete" : index === current ? "current" : ""} aria-current={index === current ? "step" : undefined} key={stage}><i>{index < current ? <VerifiedIcon size={13} /> : index + 1}</i><span>{stage}</span></li>)}</ol>;
}

export function CircularProgress({ label, value }: { label: string; value: number }) {
  return <div className="ui-circular-progress" style={{ "--progress": `${Math.min(100, Math.max(0, value)) * 3.6}deg` } as CSSProperties} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><span><strong>{value}%</strong><small>{label}</small></span></div>;
}

export function Avatar({ name, src, size = "medium" }: { name: string; src?: string; size?: "small" | "medium" | "large" }) {
  const initials = name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const pixels = size === "small" ? 28 : size === "large" ? 48 : 36;
  return <span className={`ui-avatar ${size}`} role="img" aria-label={name}>{src ? <Image src={src} width={pixels} height={pixels} alt="" /> : initials}</span>;
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return <nav className="ui-breadcrumb" aria-label="Breadcrumb">{items.map((item, index) => <span key={item.label}>{index ? <ChevronInlineEndIcon size={13} /> : null}{item.href ? <a href={item.href}>{item.label}</a> : <strong aria-current="page">{item.label}</strong>}</span>)}</nav>;
}

export function Pagination({ page, pages, label, onChange }: { page: number; pages: number; label: string; onChange: (page: number) => void }) {
  return <nav className="ui-pagination" aria-label={label}>{Array.from({ length: pages }, (_, index) => index + 1).map((item) => <button type="button" aria-current={item === page ? "page" : undefined} aria-label={`${label} ${item}`} onClick={() => onChange(item)} key={item}>{item}</button>)}</nav>;
}

export function FilterChip({ children, selected = false, count, onClick }: { children: ReactNode; selected?: boolean; count?: number; onClick?: () => void }) {
  return <button type="button" className="ui-filter-chip" aria-pressed={selected} onClick={onClick}><span>{children}</span>{count !== undefined ? <b>{count}</b> : null}</button>;
}

export function SegmentedControl({ label, items, selected, onChange }: { label: string; items: { id: string; label: string }[]; selected: string; onChange: (id: string) => void }) {
  return <div className="ui-segmented" role="group" aria-label={label}>{items.map((item) => <button type="button" aria-pressed={item.id === selected} onClick={() => onChange(item.id)} key={item.id}>{item.label}</button>)}</div>;
}

export function CommandItem({ icon, label, shortcut, onClick }: { icon: ReactNode; label: string; shortcut?: string; onClick?: () => void }) {
  return <button type="button" className="ui-command-item" onClick={onClick}>{icon}<span>{label}</span>{shortcut ? <kbd>{shortcut}</kbd> : <ChevronInlineEndIcon size={14} />}</button>;
}

export function TimelineItem({ title, detail, time, status = "neutral" }: { title: string; detail: string; time: string; status?: BadgeType }) {
  return <article className="ui-timeline-item"><i className={status} /><div><strong>{title}</strong><p>{detail}</p></div><time>{time}</time></article>;
}

export function TaskRow({ title, output, owner, due, complete = false, onToggle }: { title: string; output: string; owner: string; due: string; complete?: boolean; onToggle?: () => void }) {
  return <article className="ui-task-row"><button type="button" aria-label={`Complete: ${title}`} aria-pressed={complete} onClick={onToggle}><VerifiedIcon size={14} /></button><div><strong>{title}</strong><small>{output}</small></div><span>{owner}</span><time>{due}</time></article>;
}

export function MetricBlock({ icon, label, value, detail }: { icon: ReactNode; label: string; value: string; detail: string }) {
  return <article className="ui-metric-block">{icon}<span>{label}</span><strong>{value}</strong><small>{detail}</small></article>;
}

export function EvidenceRow({ title, status, source, action }: { title: string; status: BadgeType; source: string; action?: ReactNode }) {
  return <article className="ui-evidence-row"><EvidenceIcon size={18} /><div><strong>{title}</strong><small>{source}</small></div><Badge type={status} compact>{status}</Badge>{action}</article>;
}

export function SourceCitation({ sourceId, title, reviewed, href }: { sourceId: string; title: string; reviewed: string; href?: string }) {
  const content = <><SourceExternalIcon size={15} /><span><strong>{title}</strong><small><bdi>{sourceId}</bdi> · {reviewed}</small></span></>;
  return href ? <a className="ui-source-citation" href={href}>{content}</a> : <span className="ui-source-citation">{content}</span>;
}

export function EmptyState({ icon, title, message, action }: { icon: ReactNode; title: string; message: string; action?: ReactNode }) {
  return <section className="ui-state-panel empty">{icon}<strong>{title}</strong><p>{message}</p>{action}</section>;
}

export function OfflineState({ title, message, action }: { title: string; message: string; action?: ReactNode }) {
  return <section className="ui-state-panel offline"><AmbiguousIcon size={24} /><strong>{title}</strong><p>{message}</p>{action}</section>;
}

export class ErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function Toast({ type = "information", title, message, dismissLabel, durationMs = 5000, onDismiss }: { type?: "information" | "success" | "error"; title: string; message: string; dismissLabel: string; durationMs?: number; onDismiss?: () => void }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!onDismiss || paused) return;
    const timer = window.setTimeout(onDismiss, Math.max(5000, durationMs));
    return () => window.clearTimeout(timer);
  }, [durationMs, onDismiss, paused]);
  return <section className={`ui-toast ${type}`} role="status" aria-live="polite" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}><span>{type === "success" ? <VerifiedIcon size={18} /> : type === "error" ? <MissingEvidenceIcon size={18} /> : <EvidenceIcon size={18} />}</span><div><strong>{title}</strong><p>{message}</p></div>{onDismiss ? <IconButton label={dismissLabel} icon={<CloseIcon size={15} />} onClick={onDismiss} /> : null}</section>;
}

export function LoadingSkeleton({ lines = 3, label = "Loading sample records", geometry = "list" }: { lines?: number; label?: string; geometry?: "list" | "card" | "table" }) {
  return <div className={`ui-skeleton ${geometry}`} role="status" aria-live="polite" aria-label={label}><i className="media" />{Array.from({ length: lines }, (_, index) => <i className="line" key={index} />)}<span className="ui-skeleton-copy">{label}</span></div>;
}
