import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  Onboarding,
  clearApplyJetDemoKeys,
  initialOnboardingData,
  loadOnboardingState,
  onboardingSteps,
  onboardingStorageKey,
  saveOnboardingState,
  validateOnboardingStep,
} from "@/components/onboarding";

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

describe("onboarding form system", () => {
  beforeEach(() => {
    cleanup();
    Object.defineProperty(window, "localStorage", { value: memoryStorage(), configurable: true });
    window.history.replaceState({}, "", "/en/demo");
    Object.defineProperty(window, "scrollTo", { value: vi.fn(), configurable: true });
  });

  it("defines the required seven-step sequence and bilingual progress copy", () => {
    expect(onboardingSteps.map((step) => step.en)).toEqual([
      "Goal",
      "Academic profile",
      "Experience",
      "Tests",
      "Countries",
      "Funding",
      "Review",
    ]);

    const english = renderToStaticMarkup(<Onboarding locale="en" />);
    const persian = renderToStaticMarkup(<Onboarding locale="fa" />);
    expect(english).toContain("Step 1 of 7");
    expect(english).toContain("Illustrative data · this browser only");
    expect(english).toContain('data-data-mode="illustrative-demo"');
    expect(persian).toContain("گام ۱ از ۷");
    expect(persian).toContain("داده‌های نمونه · فقط در این مرورگر");
  });

  it("returns specific corrective validation without requiring errors before interaction", () => {
    const goal = validateOnboardingStep("goal", {
      ...initialOnboardingData,
      name: "",
      subject: "",
      intake: "",
    });
    expect(goal).toEqual({
      name: "Enter the applicant’s full name.",
      subject: "Choose the primary subject you want to study.",
      intake: "Choose a target intake so the sample timeline has an anchor.",
    });

    const academics = validateOnboardingStep("academics", {
      ...initialOnboardingData,
      gpa: "21",
      gpaScale: "20",
      graduationDate: "June 2026",
    });
    expect(academics.gpa).toContain("between 0 and the selected grading scale");
    expect(academics.graduationDate).toContain("day / month / year");

    const persian = validateOnboardingStep("funding", {
      ...initialOnboardingData,
      annualBudget: "not-a-number",
    }, true);
    expect(persian.annualBudget).toContain("بودجهٔ سالانه");
  });

  it("saves and restores step, data provenance, and completion state", () => {
    saveOnboardingState(window.localStorage, {
      version: 1,
      step: 4,
      data: { ...initialOnboardingData, name: "Leila Rahimi" },
      modifiedFields: ["name"],
      completed: false,
    });

    expect(loadOnboardingState(window.localStorage)).toMatchObject({
      version: 1,
      step: 4,
      data: { name: "Leila Rahimi", degreeLevel: "Master’s" },
      modifiedFields: ["name"],
      completed: false,
    });

    window.localStorage.setItem(onboardingStorageKey, "{invalid json");
    expect(loadOnboardingState(window.localStorage)).toBeNull();
  });

  it("clears only Apply Jet demo keys", () => {
    window.localStorage.setItem(onboardingStorageKey, "draft");
    window.localStorage.setItem("applyjet-demo-profile", "profile");
    window.localStorage.setItem("unrelated-product-setting", "preserve");

    clearApplyJetDemoKeys(window.localStorage);

    expect(window.localStorage.getItem(onboardingStorageKey)).toBeNull();
    expect(window.localStorage.getItem("applyjet-demo-profile")).toBeNull();
    expect(window.localStorage.getItem("unrelated-product-setting")).toBe("preserve");
  });

  it("preserves edited data when moving forward, refreshing, and moving backward", async () => {
    const first = render(<Onboarding locale="en" />);
    const name = screen.getByLabelText(/Applicant full name/);
    fireEvent.change(name, { target: { value: "Leila Rahimi" } });
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByRole("heading", { name: "Academic profile" })).toBeTruthy();

    await waitFor(() => expect(loadOnboardingState(window.localStorage)?.step).toBe(1));
    first.unmount();

    render(<Onboarding locale="en" />);
    await waitFor(() => expect(screen.getByRole("heading", { name: "Academic profile" })).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByDisplayValue("Leila Rahimi")).toBeTruthy();
    expect(loadOnboardingState(window.localStorage)?.modifiedFields).toContain("name");
  });

  it("focuses a corrective summary after an attempted invalid continue", async () => {
    render(<Onboarding locale="en" />);
    const name = screen.getByLabelText(/Applicant full name/);
    fireEvent.change(name, { target: { value: "" } });
    expect(screen.queryByRole("alert")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    const summary = await screen.findByRole("alert");
    await waitFor(() => expect(document.activeElement).toBe(summary));
    expect(screen.getAllByText("Enter the applicant’s full name.").length).toBeGreaterThanOrEqual(1);
  });
});
