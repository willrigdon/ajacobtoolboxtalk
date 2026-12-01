import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download, Plus, Send, Trash2 } from "lucide-react";
import { CompanyMark } from "@/components/toolbox/company-logo";
import { blobToBase64, buildRecordPdf, downloadBlob, type RecordSheetData } from "@/lib/build-pdf";
import { fileStamp, formatMeetingDate, formatMeetingDay, isPlaceholder, toDatetimeLocalValue } from "@/lib/meeting-format";
import { saveMeetingPdf } from "@/lib/meeting-pdf";
import { publishPdfLink } from "@/lib/publish-pdf";
import { CREW, CREW_NAMES, OTHER_NAME } from "@/lib/employees";
import { explainEmailError, sendRecordEmail } from "@/lib/send-record";
import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
} from "@/lib/toolbox-config";
import {
  clearMail,
  clearNames,
  defaultMailSettings,
  loadDraft,
  loadMail,
  loadNames,
  saveDraft,
  saveMail,
  saveNames,
  type MailSettings,
} from "@/lib/toolbox-storage";

type Participant = { id: string; name: string; signed: boolean; manual: boolean };
type Status = { kind: "ok" | "err"; text: string } | null;
const CREW_ACK =
  "By signing, I acknowledge that I was in attendance at this tool box meeting. My typed name is my digital signature on this record.";
const DIRECTOR_ACK =
  "By signing, I acknowledge that I have reviewed this tool box meeting record. Crew signatures mean those people were in attendance.";

type PendingSign = { title: string; body: string; apply: () => void };
type FieldErrors = { dateTime: boolean; location: boolean; lead: boolean; subject: boolean };

const emptyErrors = (): FieldErrors => ({
  dateTime: false,
  location: false,
  lead: false,
  subject: false,
});

function seedParticipants(): Participant[] {
  return Array.from({ length: 8 }, (_, index) => ({
    id: `seed-${index}`,
    name: "",
    signed: false,
    manual: false,
  }));
}

function fieldClass(invalid: boolean) {
  return [
    "h-12 w-full rounded-lg border bg-surface px-3 text-base text-ink outline-none",
    invalid ? "border-brick" : "border-line focus:border-ink",
  ].join(" ");
}

function ScriptAck({
  name,
  signed,
  onSign,
  onClear,
}: {
  name: string;
  signed: boolean;
  onSign: () => void;
  onClear: () => void;
}) {
  return (
    <div className="mt-2 flex items-end gap-2">
      {signed ? (
        <button
          type="button"
          className="h-12 shrink-0 rounded-lg border border-line bg-surface px-3 text-sm font-semibold text-ink"
          onClick={onClear}
        >
          Undo
        </button>
      ) : (
        <button type="button" className="h-12 shrink-0 rounded-lg bg-ink px-4 font-semibold text-surface" onClick={onSign}>
          Sign
        </button>
      )}
      <div className="flex h-12 min-w-0 flex-1 items-end overflow-hidden border-b border-ink px-1">
        {signed && name.trim() ? (
          <span className="truncate font-script text-3xl leading-none text-ink">{name.trim()}</span>
        ) : (
          <span className="pb-1 text-sm text-muted">Tap Sign to acknowledge</span>
        )}
      </div>
    </div>
  );
}

export function MeetingForm() {
  const [dateTime, setDateTime] = useState("");
  const [location, setLocation] = useState("");
  const [lead, setLead] = useState("");
  const [leadSigned, setLeadSigned] = useState(false);
  const [subject, setSubject] = useState("");
  const [participants, setParticipants] = useState<Participant[]>(seedParticipants);
  const [discussed, setDiscussed] = useState("");
  const [problems, setProblems] = useState("");
  const [suggestions, setSuggestions] = useState("");
  const [directorName, setDirectorName] = useState("");
  const [directorSigned, setDirectorSigned] = useState(false);
  const [mail, setMail] = useState<MailSettings>(defaultMailSettings);
  const [errors, setErrors] = useState<FieldErrors>(emptyErrors);
  const [status, setStatus] = useState<Status>(null);
  const [pendingSign, setPendingSign] = useState<PendingSign | null>(null);
  const [busy, setBusy] = useState<"pdf" | "send" | null>(null);
  const [ready, setReady] = useState(false);
  const setupRef = useRef<HTMLDetailsElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      setLocation(draft.location);
      setLead(draft.lead);
      setLeadSigned(draft.leadSigned);
      setSubject(draft.subject);
      setDiscussed(draft.discussed);
      setProblems(draft.problems);
      setSuggestions(draft.suggestions);
      setDirectorName(draft.directorName);
      setDirectorSigned(draft.directorSigned);
      const count = Math.max(8, draft.participants.length);
      setParticipants(
        Array.from({ length: count }, (_, index) => {
          const saved = draft.participants[index];
          const name = saved?.name ?? "";
          return {
            id: `seed-${index}`,
            name,
            signed: saved?.signed === true && name.trim().length > 0,
            manual: saved?.manual === true || (name.trim().length > 0 && !CREW_NAMES.has(name)),
          };
        }),
      );
    } else {
      const saved = loadNames();
      if (saved.length > 0) {
        const count = Math.max(8, saved.length);
        setParticipants(
          Array.from({ length: count }, (_, index) => ({
            id: `seed-${index}`,
            name: saved[index] ?? "",
            signed: false,
            manual: Boolean(saved[index]?.trim()) && !CREW_NAMES.has(saved[index] ?? ""),
          })),
        );
      }
    }
    const storedMail = loadMail();
    const nextMail = storedMail ?? defaultMailSettings();
    setMail(nextMail);
    saveMail(nextMail);
    setDateTime(toDatetimeLocalValue(new Date()));
    setReady(true);
  }, [EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID]);

  useEffect(() => {
    if (!ready) return;
    const draft = {
      location,
      lead,
      leadSigned,
      subject,
      participants: participants.map((person) => ({
        name: person.name,
        signed: person.signed,
        manual: person.manual,
      })),
      discussed,
      problems,
      suggestions,
      directorName,
      directorSigned,
    };
    saveDraft(draft);
    saveNames(participants.map((person) => person.name));
  }, [
    ready,
    location,
    lead,
    leadSigned,
    subject,
    participants,
    discussed,
    problems,
    suggestions,
    directorName,
    directorSigned,
  ]);

  useEffect(() => {
    if (!status) return;
    statusRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  const namedCount = participants.filter((person) => person.name.trim()).length;
  const signedCount = participants.filter((person) => person.signed).length;
  const mailReady =
    !isPlaceholder(mail.toEmail) &&
    mail.toEmail.includes("@") &&
    !isPlaceholder(mail.publicKey) &&
    !isPlaceholder(mail.serviceId) &&
    !isPlaceholder(mail.templateId);

  function updateMail(patch: Partial<MailSettings>) {
    setMail((current) => {
      const next = { ...current, ...patch };
      saveMail(next);
      return next;
    });
  }

  function validate() {
    const next: FieldErrors = {
      dateTime: !dateTime,
      location: !location.trim(),
      lead: !lead.trim(),
      subject: !subject.trim(),
    };
    setErrors(next);
    const missing = [
      next.dateTime ? "date and time" : "",
      next.location ? "location" : "",
      next.lead ? "meeting lead" : "",
      next.subject ? "meeting subject" : "",
    ].filter(Boolean);
    if (missing.length === 0) return true;
    setStatus({ kind: "err", text: `Add ${missing.join(", ")} before continuing.` });
    const focusId = next.dateTime ? "date-time" : next.location ? "location" : next.lead ? "lead-name" : "subject";
    document.getElementById(focusId)?.focus();
    return false;
  }

  function liveValue(id: string, fallback: string) {
    const field = document.getElementById(id);
    if (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) return field.value;
    return fallback;
  }

  function crewOnPage() {
    const cards = document.querySelectorAll("[data-crew-row]");
    if (cards.length === 0) {
      return participants.map((person) => ({
        name: person.name.trim(),
        signature: person.signed ? person.name.trim() : "",
      }));
    }
    return Array.from(cards).map((card) => {
      const typed = card.querySelector("[data-crew-typed]");
      const select = card.querySelector("select");
      let name = "";
      if (typed instanceof HTMLInputElement) name = typed.value.trim();
      else if (select instanceof HTMLSelectElement) {
        const picked = select.selectedOptions[0]?.value ?? select.value;
        name = picked === OTHER_NAME ? "" : picked.trim();
      }
      const signed = card.getAttribute("data-signed") === "true" && name.length > 0;
      return { name, signature: signed ? name : "" };
    });
  }

  function sheetData(): RecordSheetData {
    const discussedNow = liveValue("discussed", discussed);
    const problemsNow = liveValue("problems", problems);
    const suggestionsNow = liveValue("suggestions", suggestions);
    const leadNow = liveValue("lead-name", lead).trim();
    const directorNow = liveValue("director-name", directorName).trim();
    if (discussedNow !== discussed) setDiscussed(discussedNow);
    if (problemsNow !== problems) setProblems(problemsNow);
    if (suggestionsNow !== suggestions) setSuggestions(suggestionsNow);
    if (leadNow !== lead) setLead(leadNow);
    if (directorNow !== directorName) setDirectorName(directorNow);
    const crew = crewOnPage();
    setParticipants((current) =>
      current.map((person, index) => {
        const live = crew[index];
        if (!live) return person;
        return {
          ...person,
          name: live.name,
          signed: live.signature.length > 0,
          manual: live.name.length > 0 && !CREW_NAMES.has(live.name),
        };
      }),
    );
    return {
      dateTime,
      location: liveValue("location", location).trim(),
      lead: leadNow,
      leadSignature: leadSigned && leadNow ? leadNow : "",
      subject: liveValue("subject", subject).trim(),
      participants: crew.filter((person) => person.name),
      discussed: discussedNow,
      problems: problemsNow,
      suggestions: suggestionsNow,
      directorSignature: directorSigned && directorNow ? directorNow : "",
    };
  }

  async function createPdf() {
    return buildRecordPdf(sheetData());
  }

  async function onDownload() {
    if (!validate()) return;
    setBusy("pdf");
    setStatus(null);
    try {
      const pdf = await createPdf();
      downloadBlob(pdf, `Tool-Box-Meeting-${fileStamp(dateTime)}.pdf`);
      setStatus({ kind: "ok", text: "PDF downloaded. Check your files or downloads." });
    } catch (error) {
      setStatus({
        kind: "err",
        text: error instanceof Error ? error.message : "Could not build the PDF.",
      });
    } finally {
      setBusy(null);
    }
  }

  async function onSend() {
    if (!validate()) return;
    if (!mailReady) {
      setupRef.current?.setAttribute("open", "");
      setStatus({
        kind: "err",
        text: "Add the superintendent email under Email setup. A PDF can still be downloaded.",
      });
      return;
    }
    setBusy("send");
    setStatus(null);
    let downloadUrl = "";
    try {
      const pdf = await createPdf();
      const when = formatMeetingDate(dateTime);
      const subjectLine = `A Jacob Masonry Toolbox Talk (${formatMeetingDay(dateTime)})`;
      const filename = `Tool-Box-Meeting-${fileStamp(dateTime)}.pdf`;
      try {
        downloadUrl = await publishPdfLink(pdf, filename);
      } catch {
        try {
          const stored = await saveMeetingPdf({
            data: { pdfBase64: await blobToBase64(pdf), filename },
          });
          downloadUrl = stored.publicUrl;
        } catch {
          downloadUrl = "";
        }
      }
      const message = [
        "Tool Box Meeting Record",
        "",
        `Date: ${when}`,
        `Location: ${location.trim()}`,
        `Subject: ${subject.trim()}`,
        `Meeting lead: ${lead.trim()}`,
        `Participants: ${namedCount}`,
        "",
        downloadUrl
          ? `Download the PDF (no login required):\n${downloadUrl}\n\nThis link stays up for 3 months.`
          : "The PDF link could not be created. Download the PDF on the phone that sent this and forward that file.",
      ].join("\n");
      await sendRecordEmail({
        mail,
        subject: subjectLine,
        message,
        downloadUrl,
        date: when,
        location: location.trim(),
        meetingSubject: subject.trim(),
        lead: lead.trim(),
        participantCount: namedCount,
      });
      saveNames(participants.map((person) => person.name));
      setStatus({
        kind: "ok",
        text: downloadUrl
          ? `Sent to ${mail.toEmail.trim()}. The email link opens the PDF with no login. It stays up for 3 months.`
          : `Sent to ${mail.toEmail.trim()}, but the PDF link failed. Tap Download PDF on this phone and forward that file.`,
      });
    } catch (error) {
      const detail = explainEmailError(error);
      setStatus({
        kind: "err",
        text: downloadUrl
          ? `${detail} The PDF link is ready if you need to forward it: ${downloadUrl}`
          : detail,
      });
    } finally {
      setBusy(null);
    }
  }

  function acknowledge(name: string, inputId: string, apply: () => void, who: "crew" | "director" = "crew") {
    if (!name.trim()) {
      setStatus({ kind: "err", text: "Enter the name first, then tap Sign to acknowledge." });
      document.getElementById(inputId)?.focus();
      return;
    }
    setStatus(null);
    setPendingSign({
      title: who === "director" ? "Director acknowledgement" : "Attendance acknowledgement",
      body: who === "director" ? DIRECTOR_ACK : CREW_ACK,
      apply,
    });
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="h-1.5 bg-brick" />
      <main className="page-pad mx-auto w-full max-w-xl px-4 pt-5">
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-display text-2xl uppercase leading-none tracking-wide text-ink">A. Jacob Masonry</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-brick">Construction</p>
            <h1 className="mt-3 font-display text-4xl leading-none text-ink">Tool Box Meeting</h1>
            <p className="mt-2 text-base text-pretty text-muted">
              Fill this out on site. The PDF matches the paper record.
            </p>
          </div>
          <CompanyMark width={72} />
        </header>

        <section className="mt-6 rounded-xl border border-line bg-surface p-4">
          <h2 className="font-display text-2xl leading-none text-ink">Meeting</h2>
          <label className="mt-4 block text-sm font-semibold text-ink" htmlFor="date-time">
            Date and time
          </label>
          <input
            id="date-time"
            type="datetime-local"
            className={`mt-1 ${fieldClass(errors.dateTime)}`}
            value={dateTime}
            onChange={(event) => setDateTime(event.target.value)}
          />

          <label className="mt-4 block text-sm font-semibold text-ink" htmlFor="location">
            Location
          </label>
          <input
            id="location"
            className={`mt-1 ${fieldClass(errors.location)}`}
            value={location}
            autoComplete="off"
            onChange={(event) => setLocation(event.target.value)}
          />

          <label className="mt-4 block text-sm font-semibold text-ink" htmlFor="lead-name">
            Meeting lead by
          </label>
          <input
            id="lead-name"
            className={`mt-1 ${fieldClass(errors.lead)}`}
            value={lead}
            autoComplete="name"
            onChange={(event) => {
              const name = event.target.value;
              setLead(name);
              if (!name.trim()) setLeadSigned(false);
            }}
          />

          <p className="mt-4 text-sm font-semibold text-ink">Lead signature</p>
          <ScriptAck
            name={lead}
            signed={leadSigned}
            onSign={() => acknowledge(lead, "lead-name", () => setLeadSigned(true))}
            onClear={() => setLeadSigned(false)}
          />

          <label className="mt-4 block text-sm font-semibold text-ink" htmlFor="subject">
            Meeting subject
          </label>
          <input
            id="subject"
            className={`mt-1 ${fieldClass(errors.subject)}`}
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
          />
        </section>

        <section className="mt-4 rounded-xl border border-line bg-surface p-4">
          <h2 className="font-display text-2xl leading-none text-ink">Notes</h2>
          <label className="mt-4 block text-sm font-semibold text-ink" htmlFor="discussed">
            Items discussed
          </label>
          <textarea
            id="discussed"
            rows={4}
            className="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-3 text-base text-ink outline-none focus:border-ink"
            value={discussed}
            onChange={(event) => setDiscussed(event.target.value)}
            onInput={(event) => setDiscussed(event.currentTarget.value)}
          />
          <label className="mt-4 block text-sm font-semibold text-ink" htmlFor="problems">
            Problems / issues identified along with areas
          </label>
          <textarea
            id="problems"
            rows={4}
            className="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-3 text-base text-ink outline-none focus:border-ink"
            value={problems}
            onChange={(event) => setProblems(event.target.value)}
            onInput={(event) => setProblems(event.currentTarget.value)}
          />
          <label className="mt-4 block text-sm font-semibold text-ink" htmlFor="suggestions">
            Member's suggestions
          </label>
          <textarea
            id="suggestions"
            rows={4}
            className="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-3 text-base text-ink outline-none focus:border-ink"
            value={suggestions}
            onChange={(event) => setSuggestions(event.target.value)}
            onInput={(event) => setSuggestions(event.currentTarget.value)}
          />
        </section>

        <section className="mt-4 rounded-xl border border-line bg-surface p-4">
          <h2 className="font-display text-2xl leading-none text-ink">Crew</h2>
          <p className="mt-1 text-sm text-muted">
            {namedCount} names · {signedCount} acknowledged. Pick a crew member, or type a name if they are not on the list. Tap Sign to acknowledge. Everything stays on this phone except the date, which updates each time you open it.
          </p>
          <button
            type="button"
            className="mt-2 h-11 text-sm font-semibold text-brick"
            onClick={() => {
              if (!window.confirm("Clear the saved crew names on this phone?")) return;
              clearNames();
              setParticipants(seedParticipants());
            }}
          >
            Clear saved names
          </button>

          <div className="mt-4 flex flex-col gap-3">
            {participants.map((person, index) => (
              <div key={person.id} data-crew-row data-signed={person.signed ? "true" : "false"} className="rounded-lg border border-line bg-bg p-3">
                <label className="text-sm font-semibold text-ink" htmlFor={`name-${person.id}`}>
                  Name {index + 1}
                </label>
                <select
                  id={person.manual ? undefined : `name-${person.id}`}
                  className={`mt-1 ${fieldClass(false)}`}
                  value={person.manual ? OTHER_NAME : person.name}
                  onChange={(event) => {
                    const value = event.target.value;
                    setParticipants((current) =>
                      current.map((row) => {
                        if (row.id !== person.id) return row;
                        if (value === OTHER_NAME) {
                          return { ...row, manual: true, name: row.manual ? row.name : "", signed: false };
                        }
                        return { ...row, manual: false, name: value, signed: false };
                      }),
                    );
                  }}
                  onInput={(event) => {
                    const value = event.currentTarget.value;
                    setParticipants((current) =>
                      current.map((row) => {
                        if (row.id !== person.id) return row;
                        if (value === OTHER_NAME) {
                          return { ...row, manual: true, name: row.manual ? row.name : "", signed: false };
                        }
                        return { ...row, manual: false, name: value, signed: false };
                      }),
                    );
                  }}
                >
                  <option value="">Select a crew member</option>
                  {CREW.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                  <option value={OTHER_NAME}>Not on the list — type a name</option>
                </select>
                {person.manual ? (
                  <input
                    id={`name-${person.id}`}
                    data-crew-typed
                    className={`mt-2 ${fieldClass(false)}`}
                    value={person.name}
                    autoComplete="name"
                    placeholder="Type the name"
                    onChange={(event) => {
                      const name = event.target.value;
                      setParticipants((current) =>
                        current.map((row) =>
                          row.id === person.id ? { ...row, name, manual: true, signed: name.trim() ? row.signed : false } : row,
                        ),
                      );
                    }}
                  />
                ) : null}
                <div className="flex items-end gap-2">
                  <div className="min-w-0 flex-1">
                    <ScriptAck
                      name={person.name}
                      signed={person.signed}
                      onSign={() =>
                        acknowledge(person.name, `name-${person.id}`, () =>
                          setParticipants((current) =>
                            current.map((row) => (row.id === person.id ? { ...row, signed: true } : row)),
                          ),
                        )
                      }
                      onClear={() =>
                        setParticipants((current) =>
                          current.map((row) => (row.id === person.id ? { ...row, signed: false } : row)),
                        )
                      }
                    />
                  </div>
                  <button
                    type="button"
                    className="mb-0 flex size-12 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink disabled:opacity-40"
                    aria-label={`Remove ${person.name.trim() || `participant ${index + 1}`}`}
                    disabled={participants.length <= 1}
                    onClick={() =>
                      setParticipants((current) => current.filter((row) => row.id !== person.id))
                    }
                  >
                    <Trash2 className="size-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface font-semibold text-ink"
            onClick={() =>
              setParticipants((current) => [
                ...current,
                { id: `add-${crypto.randomUUID()}`, name: "", signed: false, manual: false },
              ])
            }
          >
            <Plus className="size-5" />
            Add Participant
          </button>
        </section>

        <section className="mt-4 rounded-xl border border-line bg-surface p-4">
          <h2 className="font-display text-2xl leading-none text-ink">Director approval</h2>
          <p className="mt-1 text-sm text-muted">Verified & approved by Director</p>
          <label className="mt-3 block text-sm font-semibold text-ink" htmlFor="director-name">
            Director name
          </label>
          <input
            id="director-name"
            className={`mt-1 ${fieldClass(false)}`}
            value={directorName}
            autoComplete="name"
            onChange={(event) => {
              const name = event.target.value;
              setDirectorName(name);
              if (!name.trim()) setDirectorSigned(false);
            }}
          />
          <ScriptAck
            name={directorName}
            signed={directorSigned}
            onSign={() => acknowledge(directorName, "director-name", () => setDirectorSigned(true), "director")}
            onClear={() => setDirectorSigned(false)}
          />
        </section>

        <details ref={setupRef} className="mt-4 rounded-xl border border-line bg-surface">
          <summary className="flex items-center justify-between gap-3 px-4 py-3">
            <span>
              <span className="block font-display text-2xl leading-none text-ink">Email setup</span>
              <span className="mt-1 block text-sm text-muted">
                {mailReady
                  ? `From your Outlook mailbox to ${mail.toEmail}`
                  : "Add the superintendent email before sending"}
              </span>
            </span>
            <ChevronDown className="chevron size-5 shrink-0 text-ink" />
          </summary>
          <div className="px-4 pb-4">
            <ol className="list-decimal space-y-2 pl-5 text-sm text-pretty text-ink">
              <li>
                Create an account at{" "}
                <a className="font-semibold text-brick underline" href="https://www.emailjs.com/" target="_blank" rel="noreferrer">
                  emailjs.com
                </a>
                .
              </li>
              <li>
                Outlook is already connected as <strong>Steve</strong>. Service ID{" "}
                <code>service_lh33vwy</code> is filled in below. That mailbox is the From address.
              </li>
              <li>
                Template <strong>Toolbox Talk</strong> (<code>template_ors6fnm</code>) is filled in. On its Content tab,
                set To to <code>{"{{to_email}}"}</code>, Subject to <code>{"{{subject}}"}</code>, and the body to{" "}
                <code>{"{{message}}"}</code>. Do not add an attachment. The message includes the PDF download link.
              </li>
            </ol>

            <label className="mt-4 block text-sm font-semibold text-ink" htmlFor="to-email">
              Superintendent email
            </label>
            <input
              id="to-email"
              type="email"
              autoComplete="email"
              className={`mt-1 ${fieldClass(false)}`}
              value={mail.toEmail}
              onChange={(event) => updateMail({ toEmail: event.target.value })}
            />
            <label className="mt-3 block text-sm font-semibold text-ink" htmlFor="public-key">
              EMAILJS_PUBLIC_KEY
            </label>
            <input
              id="public-key"
              className={`mt-1 ${fieldClass(false)}`}
              value={mail.publicKey}
              autoComplete="off"
              onChange={(event) => updateMail({ publicKey: event.target.value })}
            />
            <label className="mt-3 block text-sm font-semibold text-ink" htmlFor="service-id">
              EMAILJS_SERVICE_ID
            </label>
            <input
              id="service-id"
              className={`mt-1 ${fieldClass(false)}`}
              value={mail.serviceId}
              autoComplete="off"
              onChange={(event) => updateMail({ serviceId: event.target.value })}
            />
            <label className="mt-3 block text-sm font-semibold text-ink" htmlFor="template-id">
              EMAILJS_TEMPLATE_ID
            </label>
            <input
              id="template-id"
              className={`mt-1 ${fieldClass(false)}`}
              value={mail.templateId}
              autoComplete="off"
              onChange={(event) => updateMail({ templateId: event.target.value })}
            />
            <button
              type="button"
              className="mt-3 h-11 text-sm font-semibold text-brick"
              onClick={() => {
                clearMail();
                setMail(defaultMailSettings());
              }}
            >
              Reset to built-in defaults
            </button>
          </div>
        </details>

        {status ? (
          <p
            ref={statusRef}
            role="status"
            className={`mt-4 rounded-lg border px-3 py-3 text-sm font-semibold ${
              status.kind === "ok" ? "border-line bg-surface text-ink" : "border-brick bg-surface text-brick"
            }`}
          >
            {status.text}
          </p>
        ) : null}
      </main>

      <div className="dock fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface">
        <div className="mx-auto flex w-full max-w-xl gap-2 px-4 pt-3">
          <button
            type="button"
            className="flex h-12 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-3 font-semibold text-ink disabled:opacity-50"
            disabled={busy !== null}
            onClick={() => void onDownload()}
          >
            <Download className="size-5" />
            {busy === "pdf" ? "Preparing…" : "Download PDF"}
          </button>
          <button
            type="button"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-brick px-3 font-semibold text-brick-ink disabled:opacity-50"
            disabled={busy !== null}
            onClick={() => void onSend()}
          >
            <Send className="size-5" />
            {busy === "send" ? "Sending…" : "Send to Superintendent"}
          </button>
        </div>
      </div>
      {pendingSign && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ack-title"
        >
          <div className="w-full max-w-md rounded-xl border border-line bg-surface p-5 shadow-xl">
            <h2 id="ack-title" className="font-display text-3xl leading-none text-ink">
              {pendingSign.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink">{pendingSign.body}</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                className="h-12 rounded-lg border border-line bg-bg font-semibold text-ink"
                onClick={() => setPendingSign(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="h-12 rounded-lg bg-ink font-semibold text-surface"
                onClick={() => {
                  pendingSign.apply();
                  setPendingSign(null);
                }}
              >
                I agree and sign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
