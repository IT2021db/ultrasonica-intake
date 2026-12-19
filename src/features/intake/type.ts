export type ProblemArea =
  | "automation_integrations"
  | "ai_assistant_docs"
  | "custom_web_b2b"
  | "process_audit";

export type ProcessFrequency =
  | "daily"
  | "several_times_week"
  | "weekly"
  | "monthly_or_ad_hoc";

export type DataSensitivity =
  | "none"
  | "standard_b2b_confidential"
  | "personal_rodo_sensitive";

export type AutonomyLevel =
  | "human_in_the_loop_required"
  | "semi_auto_with_approval"
  | "auto_with_audit_log";

export type StartTimeline =
  | "asap_2_weeks"
  | "within_1_month"
  | "1_to_3_months"
  | "exploring";

export interface IntakeFormData {
  // Krok 1: Obszar problemu i cel
  problemArea: ProblemArea | "";
  businessGoal: string;

  // Krok 2: Kontekst procesu
  currentTools: string;
  bottleneckDescription: string;
  frequency: ProcessFrequency | "";

  // Krok 3: Bezpieczeństwo i ramy czasowe
  dataSensitivity: DataSensitivity | "";
  autonomyLevel: AutonomyLevel | "";
  startTimeline: StartTimeline | "";

  // Krok 4: Kontakt i zgoda
  fullName: string;
  company: string;
  email: string;
  phone: string;
  rodoConsent: boolean;
}

export type ErrorMessageKey =
  | "problemArea"
  | "businessGoal"
  | "currentTools"
  | "bottleneckDescription"
  | "frequency"
  | "dataSensitivity"
  | "autonomyLevel"
  | "startTimeline"
  | "fullName"
  | "company"
  | "email"
  | "rodoConsent";

export type FormErrors = Partial<Record<keyof IntakeFormData, ErrorMessageKey>>;

export type UpdateFieldFn = <K extends keyof IntakeFormData>(
  field: K,
  value: IntakeFormData[K],
) => void;

export interface StepProps {
  data: IntakeFormData;
  errors: FormErrors;
  onChange: UpdateFieldFn;
}

