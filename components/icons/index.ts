export type { ApplyJetIcon, IconProps } from "./core";
export {
  BrandMark,
  BrandMarkCobalt,
  BrandMarkMonochrome,
  BrandMarkReversed,
  BrandMarkTile,
} from "./brand-marks";
export * from "./signature";
export * from "./status";
export * from "./utility";

import type { ApplyJetIcon } from "./core";
import {
  ApplicantProfileIcon,
  ApplicationManagerIcon,
  ApplicationStatusIcon,
  ApplicationStudioIcon,
  DeadlineIcon,
  DecisionSupportIcon,
  DocumentMatrixIcon,
  DocumentVaultIcon,
  EligibilityIcon,
  EvidenceIcon,
  FinalAuditIcon,
  FundingIcon,
  HumanReviewIcon,
  IntelligenceLayerIcon,
  NarrativeIcon,
  PortfolioIcon,
  ProgramDiscoveryIcon,
  ProvenanceIcon,
  ReadinessIcon,
  ReapplicationIcon,
  RecommendationLetterIcon,
  ResearchProposalIcon,
  StrategyEngineIcon,
  SupervisorIcon,
} from "./signature";
import {
  AmbiguousIcon,
  ConditionalIcon,
  EligibleIcon,
  FutureIcon,
  LikelyEligibleIcon,
  MissingEvidenceIcon,
  NotEligibleIcon,
  RiskIcon,
  SimulatedIcon,
  SourceExternalIcon,
  VerifiedIcon,
  WarningIcon,
} from "./status";
import {
  BookmarkIcon,
  CalendarIcon,
  ChevronInlineEndIcon,
  ChevronInlineStartIcon,
  CloseIcon,
  CollapseIcon,
  CommandIcon,
  CompareIcon,
  DownloadIcon,
  ExpandIcon,
  FilterIcon,
  GridViewIcon,
  HelpIcon,
  LanguageIcon,
  ListViewIcon,
  MapViewIcon,
  MenuIcon,
  MoreIcon,
  NotificationIcon,
  SearchIcon,
  SettingsIcon,
  SortIcon,
  UploadIcon,
  UserIcon,
} from "./utility";

export type IconCatalogItem = {
  name: string;
  Icon: ApplyJetIcon;
};

export const signatureIconCatalog: readonly IconCatalogItem[] = [
  ["strategy-engine", StrategyEngineIcon], ["application-studio", ApplicationStudioIcon], ["application-manager", ApplicationManagerIcon], ["intelligence-layer", IntelligenceLayerIcon], ["applicant-profile", ApplicantProfileIcon], ["readiness", ReadinessIcon], ["program-discovery", ProgramDiscoveryIcon], ["eligibility", EligibilityIcon], ["funding", FundingIcon], ["portfolio", PortfolioIcon], ["supervisor", SupervisorIcon], ["evidence", EvidenceIcon], ["provenance", ProvenanceIcon], ["document-vault", DocumentVaultIcon], ["document-matrix", DocumentMatrixIcon], ["narrative", NarrativeIcon], ["recommendation-letter", RecommendationLetterIcon], ["research-proposal", ResearchProposalIcon], ["deadline", DeadlineIcon], ["application-status", ApplicationStatusIcon], ["final-audit", FinalAuditIcon], ["decision-support", DecisionSupportIcon], ["reapplication", ReapplicationIcon], ["human-review", HumanReviewIcon],
].map(([name, Icon]) => ({ name: name as string, Icon: Icon as ApplyJetIcon }));

export const statusIconCatalog: readonly IconCatalogItem[] = [
  ["verified", VerifiedIcon], ["eligible", EligibleIcon], ["likely-eligible", LikelyEligibleIcon], ["conditional", ConditionalIcon], ["missing-evidence", MissingEvidenceIcon], ["ambiguous", AmbiguousIcon], ["not-eligible", NotEligibleIcon], ["warning", WarningIcon], ["risk", RiskIcon], ["future", FutureIcon], ["simulated", SimulatedIcon], ["source-external", SourceExternalIcon],
].map(([name, Icon]) => ({ name: name as string, Icon: Icon as ApplyJetIcon }));

export const utilityIconCatalog: readonly IconCatalogItem[] = [
  ["search", SearchIcon], ["command", CommandIcon], ["close", CloseIcon], ["menu", MenuIcon], ["chevron-inline-start", ChevronInlineStartIcon], ["chevron-inline-end", ChevronInlineEndIcon], ["expand", ExpandIcon], ["collapse", CollapseIcon], ["filter", FilterIcon], ["sort", SortIcon], ["grid-view", GridViewIcon], ["list-view", ListViewIcon], ["map-view", MapViewIcon], ["compare", CompareIcon], ["bookmark", BookmarkIcon], ["notification", NotificationIcon], ["calendar", CalendarIcon], ["upload", UploadIcon], ["download", DownloadIcon], ["more", MoreIcon], ["language", LanguageIcon], ["user", UserIcon], ["settings", SettingsIcon], ["help", HelpIcon],
].map(([name, Icon]) => ({ name: name as string, Icon: Icon as ApplyJetIcon }));
