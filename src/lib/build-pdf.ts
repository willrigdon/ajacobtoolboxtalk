import fontUrl from "./GreatVibes-Regular.ttf";
import logoUrl from "../components/toolbox/ajm-logo.png";
import { formatMeetingDate } from "@/lib/meeting-format";

export type SheetParticipant = {
  name: string;
  signature: string;
};

export type RecordSheetData = {
  dateTime: string;
  location: string;
  lead: string;
  leadSignature: string;
  subject: string;
  participants: SheetParticipant[];
  discussed: string;
  problems: string;
  suggestions: string;
  directorSignature: string;
};

const PAGE_W = 612;
const PAGE_H = 792;
const LEFT = 40;
const RIGHT = 572;
const WIDTH = RIGHT - LEFT;

let fontBinary: string | null = null;
let logoDataUrl: string | null = null;

function arrayBufferToBinary(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunk));
  }
  return binary;
}

async function loadAssets() {
  if (!fontBinary) {
    const response = await fetch(fontUrl);
    fontBinary = arrayBufferToBinary(await response.arrayBuffer());
  }
  if (!logoDataUrl) {
    const response = await fetch(logoUrl);
    const blob = await response.blob();
    logoDataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => reject(reader.error ?? new Error("Could not read the logo."));
      reader.readAsDataURL(blob);
    });
  }
}

type Field = {
  label: string;
  value: string;
  script?: boolean;
  flex: number;
};

function drawFields(
  pdf: import("jspdf").jsPDF,
  y: number,
  fields: Field[],
) {
  const gap = 18;
  const flexTotal = fields.reduce((sum, field) => sum + field.flex, 0);
  const usable = WIDTH - gap * (fields.length - 1);
  let x = LEFT;
  for (const field of fields) {
    const fieldWidth = (usable * field.flex) / flexTotal;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);
    pdf.text(field.label, x, y);
    const valueX = x + pdf.getTextWidth(field.label) + 6;
    const lineEnd = x + fieldWidth;
    if (field.value) {
      const maxWidth = Math.max(20, lineEnd - valueX - 2);
      if (field.script) {
        pdf.setFont("GreatVibes", "normal");
        let size = 18;
        pdf.setFontSize(size);
        while (size > 12 && pdf.getTextWidth(field.value) > maxWidth) {
          size -= 0.5;
          pdf.setFontSize(size);
        }
      } else {
        pdf.setFont("helvetica", "normal");
        let size = 11;
        pdf.setFontSize(size);
        while (size > 8 && pdf.getTextWidth(field.value) > maxWidth) {
          size -= 0.5;
          pdf.setFontSize(size);
        }
      }
      pdf.text(field.value, valueX, y);
    }
    pdf.setDrawColor(0);
    pdf.setLineWidth(0.7);
    pdf.line(valueX, y + 3, lineEnd, y + 3);
    x += fieldWidth + gap;
  }
}

function drawNotes(pdf: import("jspdf").jsPDF, title: string, body: string, lines: number, y: number) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(11);
  pdf.setTextColor(0);
  pdf.text(title, LEFT, y);
  y += 5;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);
  const wrapped = body.trim() ? pdf.splitTextToSize(body.trim(), WIDTH) : [];
  for (let index = 0; index < lines; index += 1) {
    y += 16;
    const line = wrapped[index] ?? "";
    if (line) pdf.text(line, LEFT, y - 3);
    pdf.setLineWidth(0.5);
    pdf.line(LEFT, y, RIGHT, y);
  }
  return y + 12;
}

function drawPageHeading(pdf: import("jspdf").jsPDF, title: string) {
  if (!logoDataUrl) return 120;
  const logoW = 96;
  const logoH = logoW * (1251 / 1548);
  pdf.addImage(logoDataUrl, "PNG", RIGHT - logoW, 24, logoW, logoH);
  pdf.setTextColor(0);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.text(title, LEFT, 64);
  return 24 + logoH + 26;
}

const ATTENDANCE_NOTE =
  "Disclaimer: By signing, each person acknowledges they were in attendance at this tool box meeting. A typed name is that person's digital signature.";

function drawAttendanceNote(pdf: import("jspdf").jsPDF, y: number) {
  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(8);
  pdf.setTextColor(60);
  const lines = pdf.splitTextToSize(ATTENDANCE_NOTE, WIDTH) as string[];
  pdf.text(lines, LEFT, y);
  pdf.setTextColor(0);
  return y + lines.length * 10 + 8;
}

function drawDirector(pdf: import("jspdf").jsPDF, signature: string) {
  const directorY = PAGE_H - 48;
  const signLabel = "Verified & approved by Director - Sign";
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.setTextColor(0);
  const signLabelW = pdf.getTextWidth(signLabel);
  const signLineW = 180;
  const signLineX = RIGHT - signLineW;
  pdf.text(signLabel, signLineX - signLabelW - 8, directorY);
  if (signature) {
    pdf.setFont("GreatVibes", "normal");
    pdf.setFontSize(18);
    pdf.text(signature, signLineX + 2, directorY);
  }
  pdf.setDrawColor(0);
  pdf.setLineWidth(0.7);
  pdf.line(signLineX, directorY + 3, RIGHT, directorY + 3);
  drawAttendanceNote(pdf, directorY + 18);
}

function drawSignatureHeading(pdf: import("jspdf").jsPDF, y: number) {
  pdf.setDrawColor(0);
  pdf.setLineWidth(0.8);
  pdf.line(LEFT, y, RIGHT, y);
  pdf.line(LEFT, y + 3, RIGHT, y + 3);
  y += 18;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(11);
  pdf.setTextColor(0);
  pdf.text("Participant name and signature", PAGE_W / 2, y, { align: "center" });
  y += 14;
  y = drawAttendanceNote(pdf, y);
  pdf.setDrawColor(0);
  pdf.line(LEFT, y, RIGHT, y);
  return y + 16;
}

export async function buildRecordPdf(data: RecordSheetData): Promise<Blob> {
  const { jsPDF } = await import("jspdf");
  await loadAssets();
  const pdf = new jsPDF({ unit: "pt", format: "letter", compress: true });
  if (!fontBinary || !logoDataUrl) throw new Error("Could not prepare the PDF.");
  pdf.addFileToVFS("GreatVibes-Regular.ttf", fontBinary);
  pdf.addFont("GreatVibes-Regular.ttf", "GreatVibes", "normal");

  let y = drawPageHeading(pdf, "Tool Box Meeting Record");
  drawFields(pdf, y, [
    { label: "Date and time:", value: formatMeetingDate(data.dateTime), flex: 1.25 },
    { label: "Location:", value: data.location, flex: 1 },
  ]);
  y += 24;
  drawFields(pdf, y, [
    { label: "Meeting lead by:", value: data.lead, flex: 1.25 },
    { label: "Sign:", value: data.leadSignature, script: true, flex: 1 },
  ]);
  y += 24;
  drawFields(pdf, y, [{ label: "Meeting Subject:", value: data.subject, flex: 1 }]);
  y += 16;

  const rows = data.participants.filter((row) => row.name.trim() || row.signature.trim());
  if (rows.length > 0) {
    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(10);
    pdf.setTextColor(0);
    pdf.text("Crew signatures are on the next page.", LEFT, y);
    y += 18;
  }

  const directorY = PAGE_H - 48;
  const blockHeight = (lines: number) => 5 + lines * 16 + 12;
  let noteLines = 5;
  while (noteLines > 3 && y + blockHeight(noteLines) * 3 > directorY - 16) noteLines -= 1;
  y = drawNotes(pdf, "Items Discussed:", data.discussed, noteLines, y);
  y = drawNotes(pdf, "Problems/Issues identified along with areas:", data.problems, noteLines, y);
  drawNotes(pdf, "Member's Suggestions:", data.suggestions, noteLines, y);
  drawDirector(pdf, data.directorSignature);

  let index = 0;
  while (index < rows.length) {
    pdf.addPage();
    y = drawPageHeading(pdf, "Tool Box Meeting Record");
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);
    const when = formatMeetingDate(data.dateTime);
    const where = data.location ? `Location: ${data.location}` : "";
    pdf.text([when, where].filter(Boolean).join("    "), LEFT, y);
    y = drawSignatureHeading(pdf, y + 14);
    while (index < rows.length && y < PAGE_H - 40) {
      const row = rows[index];
      drawFields(pdf, y, [
        { label: "Name:", value: row?.name ?? "", flex: 1.15 },
        { label: "Signature:", value: row?.signature ?? "", script: true, flex: 1 },
      ]);
      y += 22;
      index += 1;
    }
  }

  return pdf.output("blob");
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(reader.error ?? new Error("Could not read the PDF."));
    reader.readAsDataURL(blob);
  });
}
