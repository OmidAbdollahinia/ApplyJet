import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NotificationCenter, demoNotifications } from "@/components/notification-center";
import { FeedbackStatePanel, StateFeedbackSystem } from "@/components/state-feedback-system";
import { Toast } from "@/components/ui-library";
import { dataBearingModules, feedbackState, feedbackStateIds, feedbackStates } from "@/lib/state-feedback";

const memoryStorage = (): Storage => {
  let values: Record<string, string> = {};
  return {
    get length() { return Object.keys(values).length; },
    clear() { values = {}; },
    getItem(key) { return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : null; },
    key(index) { return Object.keys(values)[index] ?? null; },
    removeItem(key) { delete values[key]; },
    setItem(key, value) { values[key] = String(value); },
  };
};

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

beforeEach(() => {
  Object.defineProperty(window, "localStorage", { value: memoryStorage(), configurable: true });
  Object.defineProperty(window, "requestAnimationFrame", { value: (callback: FrameRequestCallback) => { callback(0); return 1; }, configurable: true, writable: true });
});

describe("state and microcopy contract", () => {
  it("defines all seventeen named states without probability language", () => {
    expect(feedbackStateIds).toHaveLength(17);
    expect(new Set(feedbackStateIds).size).toBe(17);
    expect(feedbackStates.map((state) => state.id)).toEqual(feedbackStateIds);
    const copy = JSON.stringify(feedbackStates).toLowerCase();
    expect(copy).not.toContain("low chance");
    expect(copy).not.toContain("high chance");
    expect(copy).toContain("requires verification");
    expect(copy).toContain("missing evidence");
    expect(copy).toContain("possible eligibility concern");
  });

  it("covers every data-bearing module family with the full shared inventory", () => {
    expect(dataBearingModules).toHaveLength(6);
    for (const moduleFamily of dataBearingModules) {
      expect(moduleFamily.states).toEqual(feedbackStateIds);
      expect(new Set(moduleFamily.states).size).toBe(17);
    }
  });

  it.each(["en", "fa"] as const)("renders the full bilingual %s inventory and module contract", (locale) => {
    const { container } = render(<StateFeedbackSystem locale={locale} />);
    expect(container.querySelectorAll(".feedback-inventory-item")).toHaveLength(17);
    expect(container.querySelectorAll(".feedback-module-contract article")).toHaveLength(6);
    expect(container.querySelectorAll('[data-data-mode="illustrative-demo"]')).toHaveLength(1);
    expect(container.textContent).toContain(locale === "fa" ? "نیازمند بررسی" : "Requires verification");
  });

  it("enforces recoverable error anatomy and preserves technical detail in a disclosure", () => {
    const markup = renderToStaticMarkup(<FeedbackStatePanel state={feedbackState("unrecoverable-local-error")} locale="en" />);
    expect(markup).toContain('role="alert"');
    expect(markup).toContain("Applicant data is preserved");
    expect(markup).toContain("Restart demo module");
    expect(markup).toContain("<details");
    expect(markup).toContain("DEMO_STATE_PARSE_ERROR");
    expect(markup).toContain('width="48"');
  });

  it("gives primary state actions inline feedback beside the changed object", () => {
    render(<StateFeedbackSystem locale="en" />);
    fireEvent.change(screen.getByLabelText("State to inspect"), { target: { value: "missing-evidence" } });
    fireEvent.click(screen.getByRole("button", { name: "Add course evidence" }));
    expect(screen.getByText("Action completed locally beside the changed object.")).toBeTruthy();
  });

  it("keeps button context visible while loading final-geometry skeletons", () => {
    vi.useFakeTimers();
    const { container } = render(<StateFeedbackSystem locale="en" />);
    const button = screen.getByRole("button", { name: /Load sample records/ });
    fireEvent.click(button);
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.textContent).toContain("Load sample records");
    expect(container.querySelector('.ui-skeleton[aria-label="Loading sample records"]')).toBeTruthy();
    act(() => vi.advanceTimersByTime(650));
    expect(screen.getByText("Sample records loaded into the final list geometry.")).toBeTruthy();
  });
});

describe("critical feedback actions", () => {
  it("keeps global toasts for at least five seconds and pauses on hover", () => {
    vi.useFakeTimers();
    const dismiss = vi.fn();
    render(<Toast title="Saved" message="Program saved locally." dismissLabel="Dismiss" durationMs={100} onDismiss={dismiss} />);
    const toast = screen.getByRole("status");
    act(() => vi.advanceTimersByTime(4000));
    expect(dismiss).not.toHaveBeenCalled();
    fireEvent.mouseEnter(toast);
    act(() => vi.advanceTimersByTime(5000));
    expect(dismiss).not.toHaveBeenCalled();
    fireEvent.mouseLeave(toast);
    act(() => vi.advanceTimersByTime(4999));
    expect(dismiss).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(dismiss).toHaveBeenCalledTimes(1);
  });

  it("opens the grouped notification center and visibly marks one or all items read", () => {
    render(<NotificationCenter locale="en" />);
    const trigger = screen.getByRole("button", { name: "Open notifications" });
    expect(trigger.textContent).toContain("3");
    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Notifications" });
    expect(within(dialog).getByRole("heading", { name: "Today" })).toBeTruthy();
    expect(within(dialog).getByRole("heading", { name: "Earlier this week" })).toBeTruthy();
    expect(within(dialog).getByRole("heading", { name: "Older" })).toBeTruthy();
    expect(dialog.querySelectorAll(".notification-item")).toHaveLength(demoNotifications.length);
    fireEvent.click(within(dialog).getByRole("button", { name: "Resolve the shared deadline dependency · Mark as read" }));
    expect(within(dialog).getByRole("status").textContent).toContain("marked as read");
    expect(trigger.textContent).toContain("2");
    fireEvent.click(within(dialog).getByRole("button", { name: "Mark all read" }));
    expect(within(dialog).getByText("All read")).toBeTruthy();
    expect(trigger.querySelector("span")).toBeNull();
  });

  it("renders contemporary Persian notification labels without live claims", () => {
    render(<NotificationCenter locale="fa" />);
    fireEvent.click(screen.getByRole("button", { name: "بازکردن اعلان‌ها" }));
    const dialog = screen.getByRole("dialog", { name: "اعلان‌ها" });
    expect(within(dialog).getByText("خط زمانی نمونه · اعلان‌ها زنده نیستند")).toBeTruthy();
    expect(within(dialog).getByRole("heading", { name: "امروز" })).toBeTruthy();
    expect(within(dialog).getByText("وابستگی مشترک مهلت را حل کنید")).toBeTruthy();
  });
});
