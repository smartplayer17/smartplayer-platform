export type Locale = "ge" | "en";

export type UserRole =
  | "SUPER_ADMIN"
  | "CONTENT_MANAGER"
  | "SALES_MANAGER"
  | "SUPPORT_AGENT"
  | "CLIENT_OWNER"
  | "CLIENT_MEMBER";

export type LeadType =
  | "CALLBACK"
  | "CONSULTATION"
  | "UNIFIED_REGISTRATION_QUIZ"
  | "DEMO_REQUEST";

export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "DEMO_SCHEDULED"
  | "PROPOSAL_SENT"
  | "WON"
  | "ARCHIVED";

export type PartnerBusinessType =
  | "SYSTEM_INTEGRATOR"
  | "AV_SUPPLIER"
  | "AD_AGENCY"
  | "OTHER";

export type PartnerApplicationStatus =
  | "PENDING"
  | "IN_REVIEW"
  | "APPROVED"
  | "REJECTED";

export type LicenseStatus =
  | "ACTIVE"
  | "TRIAL"
  | "EXPIRED"
  | "SUSPENDED";

export type DocumentType = "INVOICE" | "CONTRACT" | "ACT";

export type InvoiceStatus =
  | "DRAFT"
  | "ISSUED"
  | "PAID"
  | "OVERDUE"
  | "CANCELLED";

export type TicketPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type TicketStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "WAITING_ON_CLIENT"
  | "RESOLVED"
  | "CLOSED";

export interface AuthUserSummary {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  companyId?: string | null;
  companyName?: string | null;
}

export interface CreateLeadPayload {
  type: LeadType;
  locale: Locale;
  name: string;
  companyName?: string;
  email: string;
  phone: string;
  quizAnswers?: Record<string, string[]>;
  sourcePage?: string;
  turnstileToken?: string;
}

export interface ApiSuccessResponse<T> {
  ok: true;
  data: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
  };
}
