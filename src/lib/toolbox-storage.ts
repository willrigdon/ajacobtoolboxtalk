import { isPlaceholder } from "@/lib/meeting-format";
import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  SUPERINTENDENT_EMAIL,
} from "@/lib/toolbox-config";

const NAMES_KEY = "ajm-toolbox-names";
const MAIL_KEY = "ajm-toolbox-mail";
const DRAFT_KEY = "ajm-toolbox-draft";

export type MailSettings = {
  toEmail: string;
  publicKey: string;
  serviceId: string;
  templateId: string;
};

export const defaultMailSettings = (): MailSettings => ({
  toEmail: SUPERINTENDENT_EMAIL,
  publicKey: EMAILJS_PUBLIC_KEY,
  serviceId: EMAILJS_SERVICE_ID,
  templateId: EMAILJS_TEMPLATE_ID,
});

export function loadNames(): string[] {
  try {
    const raw = localStorage.getItem(NAMES_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((name): name is string => typeof name === "string");
  } catch {
    return [];
  }
}

export function saveNames(names: string[]) {
  const cleaned = names.map((name) => name.trim()).filter(Boolean);
  localStorage.setItem(NAMES_KEY, JSON.stringify(cleaned));
}

export function clearNames() {
  localStorage.removeItem(NAMES_KEY);
}

export type SavedParticipant = {
  name: string;
  signed: boolean;
  manual: boolean;
};

export type MeetingDraft = {
  location: string;
  lead: string;
  leadSigned: boolean;
  subject: string;
  participants: SavedParticipant[];
  discussed: string;
  problems: string;
  suggestions: string;
  directorName: string;
  directorSigned: boolean;
};

function text(value: unknown) {
  return typeof value === "string" ? value : "";
}

export function loadDraft(): MeetingDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const record = parsed as Partial<MeetingDraft>;
    const participants = Array.isArray(record.participants)
      ? record.participants.flatMap((row) => {
          if (!row || typeof row !== "object") return [];
          const person = row as Partial<SavedParticipant>;
          return [
            {
              name: text(person.name),
              signed: person.signed === true && text(person.name).trim().length > 0,
              manual: person.manual === true,
            },
          ];
        })
      : [];
    return {
      location: text(record.location),
      lead: text(record.lead),
      leadSigned: record.leadSigned === true && text(record.lead).trim().length > 0,
      subject: text(record.subject),
      participants,
      discussed: text(record.discussed),
      problems: text(record.problems),
      suggestions: text(record.suggestions),
      directorName: text(record.directorName),
      directorSigned: record.directorSigned === true && text(record.directorName).trim().length > 0,
    };
  } catch {
    return null;
  }
}

export function saveDraft(draft: MeetingDraft) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

export function loadMail(): MailSettings | null {
  try {
    const raw = localStorage.getItem(MAIL_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const record = parsed as Partial<MailSettings>;
    const base = defaultMailSettings();
    return {
      toEmail: storedOrDefault(record.toEmail, base.toEmail),
      publicKey: storedOrDefault(record.publicKey, base.publicKey),
      serviceId: storedOrDefault(record.serviceId, base.serviceId),
      templateId: storedOrDefault(record.templateId, base.templateId),
    };
  } catch {
    return null;
  }
}

export function saveMail(settings: MailSettings) {
  localStorage.setItem(MAIL_KEY, JSON.stringify(settings));
}

export function clearMail() {
  localStorage.removeItem(MAIL_KEY);
}

function storedOrDefault(value: unknown, fallback: string) {
  if (typeof value !== "string" || isPlaceholder(value)) return fallback;
  return value;
}
