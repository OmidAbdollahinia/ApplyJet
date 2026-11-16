import { sampleApplicantProfile } from "@/data/catalog";
import type { ApplicantProfile, ApplicationOutcome, EstimateRun } from "@/lib/catalog/types";

type DemoState = {
  profiles: Map<string, ApplicantProfile>;
  estimates: Map<string, EstimateRun>;
  outcomes: Map<string, ApplicationOutcome>;
};

const globalState = globalThis as typeof globalThis & { __applyJetDemoState?: DemoState };
const state = globalState.__applyJetDemoState ?? {
  profiles: new Map([[sampleApplicantProfile.id, sampleApplicantProfile]]),
  estimates: new Map<string, EstimateRun>(),
  outcomes: new Map<string, ApplicationOutcome>(),
};
globalState.__applyJetDemoState = state;

export const demoState = state;

