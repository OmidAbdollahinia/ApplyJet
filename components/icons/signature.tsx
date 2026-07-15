import { createIcon } from "./core";

const route = <path d="M4.5 17.5c3 0 3.25-5.5 7.25-5.5 4.25 0 3.5-5.5 7.75-5.5" />;
const points = <><circle cx="8" cy="15" r="1.25" fill="currentColor" stroke="none" /><circle cx="13.5" cy="11" r="1.25" fill="currentColor" stroke="none" /></>;

export const StrategyEngineIcon = createIcon({ name: "StrategyEngine", emphasized: true, paths: <>{route}{points}<circle cx="12" cy="12" r="8.5" /><path d="m17.5 6.5 2-.5-.5 2" /></> });
export const ApplicationStudioIcon = createIcon({ name: "ApplicationStudio", paths: <><path d="M6.5 3.5h8l3 3v14h-11z" /><path d="M14.5 3.5v4h3" /><path d="M9 15c2.5 0 2-4 5.5-4" /><circle cx="9" cy="15" r="1.25" fill="currentColor" stroke="none" /><circle cx="14.5" cy="11" r="1.25" fill="currentColor" stroke="none" /></> });
export const ApplicationManagerIcon = createIcon({ name: "ApplicationManager", paths: <><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><path d="M8.5 4.5v15M3.5 9h17" /><path d="m12 14 1.5 1.5 3-3.5" /></> });
export const IntelligenceLayerIcon = createIcon({ name: "IntelligenceLayer", paths: <><ellipse cx="12" cy="5.5" rx="7.5" ry="3" /><path d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6M4.5 11.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />{points}</> });
export const ApplicantProfileIcon = createIcon({ name: "ApplicantProfile", paths: <><circle cx="10" cy="8" r="3" /><path d="M4.5 19c.75-4 3-6 5.5-6s4.75 2 5.5 6" /><path d="M16 9.5h4M18 7.5v4" /><circle cx="18" cy="15.5" r="1.25" fill="currentColor" stroke="none" /></> });
export const ReadinessIcon = createIcon({ name: "Readiness", paths: <><path d="M4 17.5a8.5 8.5 0 1 1 16 0" /><path d="m12 14 4-5" /><circle cx="12" cy="14" r="1.5" fill="currentColor" stroke="none" /><path d="M6.5 18.5h11" /></> });
export const ProgramDiscoveryIcon = createIcon({ name: "ProgramDiscovery", paths: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 4.5 4.5" /><path d="M7.5 12.5c1.5 0 1.5-4 5-4" /><circle cx="7.5" cy="12.5" r="1.1" fill="currentColor" stroke="none" /><circle cx="12.5" cy="8.5" r="1.1" fill="currentColor" stroke="none" /></> });
export const EligibilityIcon = createIcon({ name: "Eligibility", paths: <><path d="M12 3.5 19 6v5.5c0 4.25-2.6 7.2-7 9-4.4-1.8-7-4.75-7-9V6z" /><path d="m8.5 12 2.25 2.25 4.75-5" /></> });
export const FundingIcon = createIcon({ name: "Funding", paths: <><circle cx="9" cy="12" r="5.5" /><circle cx="15.5" cy="9" r="4.5" /><path d="M9 9.5v5M7.5 10.5H10a1.5 1.5 0 0 1 0 3H7.5" /><circle cx="15.5" cy="9" r="1" fill="currentColor" stroke="none" /></> });
export const PortfolioIcon = createIcon({ name: "Portfolio", paths: <><path d="M3.5 7.5h7l2-2h8v14h-17z" /><path d="M3.5 10.5h17" />{points}</> });
export const SupervisorIcon = createIcon({ name: "Supervisor", paths: <><circle cx="8.5" cy="8" r="2.75" /><path d="M3.5 18c.75-3.75 2.5-5.5 5-5.5s4.25 1.75 5 5.5" /><path d="M14.5 5.5h6v7h-3l-2.5 2v-2h-.5z" /><circle cx="17.5" cy="9" r="1" fill="currentColor" stroke="none" /></> });
export const EvidenceIcon = createIcon({ name: "Evidence", paths: <><path d="M6 3.5h9l3 3v14H6z" /><path d="M15 3.5v4h3M9 12h6M9 16h3" /><circle cx="16" cy="16" r="1.25" fill="currentColor" stroke="none" /></> });
export const ProvenanceIcon = createIcon({ name: "Provenance", paths: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m8.25 10.75 7.5-3.5M8.25 13.25l7.5 3.5" /></> });
export const DocumentVaultIcon = createIcon({ name: "DocumentVault", paths: <><path d="M3.5 7.5h7l2-2h8v14h-17z" /><rect x="10" y="11.5" width="7" height="5.5" rx="1.5" /><path d="M12 11.5v-1a1.5 1.5 0 0 1 3 0v1" /></> });
export const DocumentMatrixIcon = createIcon({ name: "DocumentMatrix", paths: <><rect x="3.5" y="3.5" width="17" height="17" rx="2" /><path d="M9 3.5v17M15 3.5v17M3.5 9h17M3.5 15h17" /><circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" /></> });
export const NarrativeIcon = createIcon({ name: "Narrative", paths: <><path d="M5 5h14M5 9h9M5 19c3 0 3-6 7-6 3.5 0 3 4 7 4" />{points}</> });
export const RecommendationLetterIcon = createIcon({ name: "RecommendationLetter", paths: <><path d="M6 3.5h9l3 3v14H6z" /><path d="M15 3.5v4h3M9 16h6" /><path d="m11 9 .75 1.5 1.75.25-1.25 1.25.3 1.75-1.55-.8-1.55.8.3-1.75-1.25-1.25 1.75-.25z" /></> });
export const ResearchProposalIcon = createIcon({ name: "ResearchProposal", paths: <><path d="M6 3.5h9l3 3v14H6z" /><path d="M15 3.5v4h3M9 11h6M9 15h3" /><path d="m14 18 2-3 2 3" /></> });
export const DeadlineIcon = createIcon({ name: "Deadline", paths: <><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M7 3.5v3M17 3.5v3M3.5 9h17" /><circle cx="13.5" cy="14" r="3.25" /><path d="M13.5 12.25v2l1.5 1" /></> });
export const ApplicationStatusIcon = createIcon({ name: "ApplicationStatus", paths: <><path d="M6 3.5h9l3 3v14H6z" /><path d="M15 3.5v4h3M9 11h5M9 15h3" /><circle cx="17" cy="16.5" r="2.5" fill="currentColor" stroke="none" /></> });
export const FinalAuditIcon = createIcon({ name: "FinalAudit", paths: <><path d="M5.5 3.5h9l3 3v8" /><path d="M14.5 3.5v4h3M8.5 11h5M8.5 15h3" /><circle cx="16.5" cy="16.5" r="3.5" /><path d="m19 19 2 2M15 16.5l1 1 2-2.25" /></> });
export const DecisionSupportIcon = createIcon({ name: "DecisionSupport", emphasized: true, paths: <><path d="M4 12h5c3 0 3-5 6-5h5M9 12c3 0 3 5 6 5h5" /><path d="m18 5 2 2-2 2M18 15l2 2-2 2" />{points}</> });
export const ReapplicationIcon = createIcon({ name: "Reapplication", paths: <><path d="M18.5 9A7 7 0 1 0 19 15" /><path d="m17 5 2 4-4 1" /><path d="M8 12h8M12 8l4 4-4 4" /></> });
export const HumanReviewIcon = createIcon({ name: "HumanReview", paths: <><circle cx="8.5" cy="8" r="3" /><path d="M3.5 19c.75-4 2.5-6 5-6s4.25 2 5 6" /><circle cx="17" cy="14" r="4" /><path d="m15 14 1.25 1.25L19 12.5" /></> });

