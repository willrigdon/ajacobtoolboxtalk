import { getSql } from "@/lib/db";

const ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function storeMeetingPdf(input: { pdfBase64: string; filename: string }) {
  const sql = await getSql();
  const id = crypto.randomUUID();
  const pdf = Uint8Array.from(Buffer.from(input.pdfBase64, "base64"));
  if (pdf.byteLength < 100) throw new Error("The PDF was empty.");
  await sql`insert into meeting_pdfs (id, filename, pdf) values (${id}, ${input.filename}, ${pdf})`;
  return { id };
}

export async function readMeetingPdf(id: string): Promise<{ filename: string; pdf: Uint8Array } | null> {
  if (!ID_PATTERN.test(id)) return null;
  const sql = await getSql();
  const rows = await sql<{ filename: string; pdf: unknown }>`
    select filename, pdf from meeting_pdfs where id = ${id}
  `;
  const row = rows[0];
  if (!row) return null;
  return { filename: safeFilename(row.filename), pdf: toBytes(row.pdf) };
}

const PUBLIC_LINK_SECONDS = 90 * 24 * 60 * 60;

export async function shareMeetingPdf(input: { pdfBase64: string; filename: string }) {
  const pdf = Uint8Array.from(Buffer.from(input.pdfBase64, "base64"));
  if (pdf.byteLength < 100) throw new Error("The PDF was empty.");
  if (pdf.byteLength > 3_500_000) throw new Error("That PDF is too large to share.");
  const filename = input.filename.replace(/"/g, "") || "Tool-Box-Meeting.pdf";
  const slug = `ajm-${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const response = await fetch(`https://deed.page/v1/sites?slug=${slug}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "X-Ttl": String(PUBLIC_LINK_SECONDS),
      "X-Client": "ajm-toolbox",
    },
    body: pdf,
  });
  const json = (await response.json()) as { ok?: boolean; url?: string };
  const site = json.url?.trim() ?? "";
  if (!response.ok || json.ok !== true || !site.startsWith("https://")) {
    throw new Error("Could not create a public download link. Try Download PDF and forward that file.");
  }
  const base = site.endsWith("/") ? site : `${site}/`;
  return { publicUrl: `${base}${encodeURIComponent(filename)}` };
}

function safeFilename(value: string) {
  const cleaned = value.replace(/[^\w.\- ]+/g, "").trim().slice(0, 80);
  if (!cleaned) return "Tool-Box-Meeting.pdf";
  return cleaned.toLowerCase().endsWith(".pdf") ? cleaned : `${cleaned}.pdf`;
}

function toBytes(value: unknown): Uint8Array {
  if (value instanceof Uint8Array) return value;
  if (typeof value === "string") {
    const hex = value.startsWith("\\x") ? value.slice(2) : value;
    return Uint8Array.from(Buffer.from(hex, value.startsWith("\\x") ? "hex" : "base64"));
  }
  throw new Error("Stored PDF was unreadable.");
}
