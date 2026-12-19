import type {
  AutonomyLevel,
  DataSensitivity,
  IntakeFormData,
  ProblemArea,
  ProcessFrequency,
  StartTimeline,
} from "./type";

export const INITIAL_FORM_DATA: IntakeFormData = {
  problemArea: "",
  businessGoal: "",
  currentTools: "",
  bottleneckDescription: "",
  frequency: "",
  dataSensitivity: "",
  autonomyLevel: "",
  startTimeline: "",
  fullName: "",
  company: "",
  email: "",
  phone: "",
  rodoConsent: false,
};

export const STEP_TITLES = [
  "1. Obszar i cel",
  "2. Kontekst procesu",
  "3. Bezpieczeństwo i termin",
  "4. Kontakt",
  "5. Podsumowanie",
] as const;

export const PROBLEM_AREA_LABELS: Record<ProblemArea, string> = {
  automation_integrations:
    "Ręczne przepisywanie danych i powtarzalne zadania między programami",
  ai_assistant_docs:
    "Szybka praca z dokumentami, mailami, PDF-ami i ofertami",
  custom_web_b2b:
    "Proste narzędzie online pod potrzeby naszej firmy (np. szybka wycena lub podgląd spraw)",
  process_audit:
    "Nie wiem jeszcze od czego zacząć — chcę sprawdzić, co warto uprościć",
};

export const BUSINESS_GOAL_PLACEHOLDERS: Record<ProblemArea, string> = {
  automation_integrations:
    "Np. nowe zapytanie ze strony samo trafia do CRM i tworzy projekt, a my przestajemy ręcznie przepisywać dane między programami.",
  ai_assistant_docs:
    "Np. skrócenie przygotowania ofert z 2 dni do 1 godziny dzięki szybkiemu wyciąganiu najważniejszych danych z zapytań PDF i maili.",
  custom_web_b2b:
    "Np. stworzenie prostego narzędzia do szybkiego liczenia wycen dla klientów albo przejrzystego podglądu zgłoszeń, żeby nie gubić ich w mailach i arkuszach.",
  process_audit:
    "Np. chcę uporządkować obieg dokumentów w firmie i dowiedzieć się, które powtarzalne zadania możemy najtaniej zautomatyzować na start.",
};

export const FREQUENCY_LABELS: Record<ProcessFrequency, string> = {
  daily: "Codziennie",
  several_times_week: "Kilka razy w tygodniu",
  weekly: "Raz w tygodniu",
  monthly_or_ad_hoc: "Miesięcznie lub nieregularnie",
};

export const DATA_SENSITIVITY_LABELS: Record<DataSensitivity, string> = {
  none: "Brak danych wrażliwych (ogólne informacje firmowe)",
  standard_b2b_confidential:
    "Standardowe dane firmowe (klienci, oferty, faktury, umowy)",
  personal_rodo_sensitive: "Dane osobowe RODO lub szczególnie poufne dokumenty",
};

export const AUTONOMY_LABELS: Record<AutonomyLevel, string> = {
  human_in_the_loop_required:
    "Pełna kontrola człowieka (system przygotowuje wynik, pracownik zatwierdza)",
  semi_auto_with_approval:
    "Częściowa automatyzacja (system działa w prostych sprawach, ale pyta przy wyjątkach)",
  auto_with_audit_log:
    "Pełna automatyzacja z historią zmian i powiadomieniami o błędach",
};

export const TIMELINE_LABELS: Record<StartTimeline, string> = {
  asap_2_weeks: "Jak najszybciej (chcemy ruszyć od razu? )",
  within_1_month: "W tym miesiącu ",
  "1_to_3_months": "Za 1–2 miesiące",
  exploring: "Na razie badamy temat i zakres",
};
