import type { MailSettings } from "@/lib/toolbox-storage";

export async function sendRecordEmail(options: {
  mail: MailSettings;
  subject: string;
  message: string;
  downloadUrl: string;
  date: string;
  location: string;
  meetingSubject: string;
  lead: string;
  participantCount: number;
}) {
  const { send } = await import("@emailjs/browser");
  await send(
    options.mail.serviceId.trim(),
    options.mail.templateId.trim(),
    {
      to_email: options.mail.toEmail.trim(),
      subject: options.subject,
      message: options.message,
      download_url: options.downloadUrl,
      date: options.date,
      location: options.location,
      meeting_subject: options.meetingSubject,
      lead: options.lead,
      participant_count: String(options.participantCount),
    },
    { publicKey: options.mail.publicKey.trim() },
  );
}

export function explainEmailError(error: unknown): string {
  const raw = messageOf(error);
  if (/50\s?kb|variables size|file size/i.test(raw)) {
    return `${raw} The email should only contain the download link, not the PDF file.`;
  }
  if (/quota|limit|too many/i.test(raw)) {
    return `${raw} The free email plan may be out of sends for this month.`;
  }
  return raw;
}

function messageOf(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (error && typeof error === "object") {
    if ("text" in error && error.text) return String(error.text);
    if ("message" in error && error.message) return String(error.message);
  }
  return "The email could not be sent.";
}
