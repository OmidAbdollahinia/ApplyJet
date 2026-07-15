import { createIcon } from "./core";

const compactCircle = <circle cx="8" cy="8" r="6" />;
export const VerifiedIcon = createIcon({ name: "Verified", paths: <><circle cx="12" cy="12" r="9" /><path d="m7.5 12 3 3 6-6" /></>, compactPaths: <>{compactCircle}<path d="m5 8 2 2 4-4" /></> });
export const EligibleIcon = createIcon({ name: "Eligible", paths: <><path d="M12 3.5 19 6v5.5c0 4.25-2.6 7.2-7 9-4.4-1.8-7-4.75-7-9V6z" /><path d="m8.5 12 2.25 2.25 4.75-5" /></>, compactPaths: <><path d="M8 2.5 13 4v4c0 3-1.75 4.75-5 6-3.25-1.25-5-3-5-6V4z" /><path d="m5.5 8 1.5 1.5 3.5-3.5" /></> });
export const LikelyEligibleIcon = createIcon({ name: "LikelyEligible", paths: <><circle cx="12" cy="12" r="9" strokeDasharray="3 2" /><path d="m8 12 2.5 2.5L16 9" /></>, compactPaths: <>{compactCircle}<path d="m5 8 2 2 4-4" /></> });
export const ConditionalIcon = createIcon({ name: "Conditional", paths: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>, compactPaths: <>{compactCircle}<path d="M8 4.5V8l2 1.5" /></> });
export const MissingEvidenceIcon = createIcon({ name: "MissingEvidence", paths: <><path d="M6 3.5h9l3 3v14H6z" /><path d="M15 3.5v4h3M9 12h6" /><path d="M10 17h4" strokeDasharray="2 2" /></>, compactPaths: <><path d="M4 2.5h6l2 2v9H4zM10 2.5v3h2M6 8h4M6 11h4" strokeDasharray="2 1" /></> });
export const AmbiguousIcon = createIcon({ name: "Ambiguous", paths: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.25 2.4c-.75.3-.75 1.1-.75 1.6M12 17h.01" /></>, compactPaths: <>{compactCircle}<path d="M6.5 6.25A1.75 1.75 0 1 1 8.75 8c-.75.25-.75.75-.75 1.25M8 11.5h.01" /></> });
export const NotEligibleIcon = createIcon({ name: "NotEligible", paths: <><circle cx="12" cy="12" r="9" /><path d="m8.5 8.5 7 7M15.5 8.5l-7 7" /></>, compactPaths: <>{compactCircle}<path d="m5 5 6 6M11 5l-6 6" /></> });
export const WarningIcon = createIcon({ name: "Warning", paths: <><path d="m12 3.5 9 16H3z" /><path d="M12 9v4M12 16.5h.01" /></>, compactPaths: <><path d="m8 2 6 12H2z" /><path d="M8 6v3.5M8 12h.01" /></> });
export const RiskIcon = createIcon({ name: "Risk", emphasized: true, paths: <><path d="M12 3.5 20.5 12 12 20.5 3.5 12z" /><path d="M12 8v5M12 16h.01" /></>, compactPaths: <><path d="M8 2 14 8l-6 6-6-6z" /><path d="M8 5.5v3M8 11h.01" /></> });
export const FutureIcon = createIcon({ name: "Future", paths: <><circle cx="12" cy="12" r="8" strokeDasharray="3 3" /><path d="M12 7v10M7 12h10" /></>, compactPaths: <>{compactCircle}<path d="M8 5v6M5 8h6" /></> });
export const SimulatedIcon = createIcon({ name: "Simulated", paths: <><path d="M4 15c2.5 0 2.5-6 5-6s2.5 6 5 6 2.5-6 6-6" /><path d="M5 5h14M5 19h14" />{<><circle cx="9" cy="9" r="1.1" fill="currentColor" stroke="none" /><circle cx="14" cy="15" r="1.1" fill="currentColor" stroke="none" /></>}</>, compactPaths: <><path d="M2 10c2 0 2-4 4-4s2 4 4 4 2-4 4-4M3 3h10M3 13h10" /></> });
export const SourceExternalIcon = createIcon({ name: "SourceExternal", paths: <><path d="M13 5h6v6M19 5l-9 9" /><path d="M17 14v5H5V7h5" /></>, compactPaths: <><path d="M9 3h4v4M13 3 7 9M11 9v4H3V5h4" /></> });

