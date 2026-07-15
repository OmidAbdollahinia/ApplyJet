import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ComponentLibraryDocumentation, componentSpecs } from "@/components/component-library-docs";
import {
  Alert,
  Badge,
  Button,
  Card,
  LinearProgress,
  Menu,
  Table,
  Tooltip,
} from "@/components/ui-library";
import { EvidenceIcon } from "@/components/icons";

const occurrences = (markup: string, token: string) => markup.split(token).length - 1;

describe("typed component library", () => {
  beforeEach(() => {
    cleanup();
    Object.defineProperty(window, "requestAnimationFrame", { value: (callback: FrameRequestCallback) => { callback(0); return 1; }, configurable: true, writable: true });
  });

  it("documents every required component in English and Persian", () => {
    const keys = componentSpecs.map((spec) => spec.key);
    for (const key of ["button", "icon-button", "card", "badge", "alert", "tooltip", "menu", "dialog", "drawer", "tabs", "table", "progress", "avatar", "breadcrumb", "pagination", "filter-chip", "segmented", "command-item", "timeline-item", "task-row", "metric", "evidence-row", "citation", "empty", "offline", "error-boundary", "toast", "skeleton"]) expect(keys).toContain(key);

    for (const locale of ["en", "fa"] as const) {
      const markup = renderToStaticMarkup(<ComponentLibraryDocumentation locale={locale} />);
      expect(occurrences(markup, "component-doc-card")).toBe(componentSpecs.length);
      expect(markup).toContain(locale === "fa" ? "کاربرد درست" : "Correct usage");
      expect(markup).toContain(locale === "fa" ? "هشدار سوءاستفاده" : "Misuse warning");
      expect(markup).toContain("RTL");
    }
  });

  it("renders typed button variants and exact size hooks without changing loading width anatomy", () => {
    const markup = renderToStaticMarkup(<>
      <Button variant="primary" size="small">Small</Button>
      <Button variant="secondary" size="medium" leadingIcon={<EvidenceIcon size={16} />}>Medium</Button>
      <Button variant="destructive" size="large">Large</Button>
      <Button variant="primary" loading leadingIcon={<EvidenceIcon size={16} />}>Generate</Button>
    </>);
    expect(markup).toContain("ui-button primary small");
    expect(markup).toContain("ui-button secondary medium");
    expect(markup).toContain("ui-button destructive large");
    expect(markup).toContain("ui-spinner");
    expect(markup).toContain('aria-busy="true"');
  });

  it("pairs selected cards and consequential badges with explicit text", () => {
    const markup = renderToStaticMarkup(<>
      <Card variant="selected" selectedLabel="Selected plan">Content</Card>
      <Badge type="attention">Needs review</Badge>
      <Badge type="risk">Material risk</Badge>
      <Alert type="error" title="Evidence missing" message="Add the official source." />
    </>);
    expect(markup).toContain("Selected plan");
    expect(markup).toContain("Needs review");
    expect(markup).toContain("Material risk");
    expect(markup).toContain('role="alert"');
    expect(occurrences(markup, "<svg")).toBeGreaterThanOrEqual(4);
  });

  it("supports menu arrow, Home, End, selection, and Escape behavior", () => {
    const onSelect = vi.fn();
    render(<Menu label="Application view" items={[{ id: "overview", label: "Overview" }, { id: "board", label: "Board", selected: true }, { id: "archive", label: "Archive" }]} onSelect={onSelect} />);
    const trigger = screen.getByRole("button", { name: /Application view/ });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const menu = screen.getByRole("menu");
    fireEvent.keyDown(menu, { key: "End" });
    expect(document.activeElement).toBe(screen.getByRole("menuitemradio", { name: "Archive" }));
    fireEvent.keyDown(menu, { key: "Home" });
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Overview" }));
    expect(onSelect).toHaveBeenCalledWith("overview");
    expect(screen.queryByRole("menu")).toBeNull();

    fireEvent.click(trigger);
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("delays pointer tooltips, opens immediately on focus, and dismisses with Escape", () => {
    vi.useFakeTimers();
    render(<Tooltip label="Evidence help"><button type="button">Evidence</button></Tooltip>);
    const trigger = screen.getByRole("button", { name: "Evidence" });
    fireEvent.mouseEnter(trigger);
    act(() => vi.advanceTimersByTime(399));
    expect(screen.queryByRole("tooltip")).toBeNull();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole("tooltip").textContent).toBe("Evidence help");
    fireEvent.mouseLeave(trigger);
    expect(screen.queryByRole("tooltip")).toBeNull();
    fireEvent.focus(trigger);
    expect(screen.getByRole("tooltip")).toBeTruthy();
    expect(trigger.getAttribute("aria-describedby")).toBe(screen.getByRole("tooltip").id);
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).toBeNull();
    vi.useRealTimers();
  });

  it("uses semantic tables and named progress values", () => {
    const markup = renderToStaticMarkup(<>
      <Table label="Program comparison" headers={[{ label: "Program" }, { label: "Tuition", numeric: true }]} rows={[["Data Science", "€3,900"]]} compact sticky />
      <LinearProgress label="Verified fields" value={14} max={17} />
    </>);
    expect(markup).toContain("Program comparison");
    expect(markup).toContain("ui-table compact sticky");
    expect(markup).toContain('role="progressbar"');
    expect(markup).toContain('aria-valuenow="14"');
  });
});
