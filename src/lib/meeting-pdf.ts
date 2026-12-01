import { createServerFn } from "@tanstack/react-start";

export const saveMeetingPdf = createServerFn({ method: "POST" })
  .validator((input: { pdfBase64: string; filename: string }) => {
    if (!input || typeof input.pdfBase64 !== "string" || input.pdfBase64.length < 80) {
      throw new Error("Missing PDF.");
    }
    if (input.pdfBase64.length > 2_000_000) throw new Error("That PDF is too large to store.");
    const raw = typeof input.filename === "string" ? input.filename.trim() : "";
    const cleaned = raw.replace(/[^\w.\- ]+/g, "").slice(0, 80);
    const filename = cleaned
      ? cleaned.toLowerCase().endsWith(".pdf")
        ? cleaned
        : `${cleaned}.pdf`
      : "Tool-Box-Meeting.pdf";
    return { pdfBase64: input.pdfBase64, filename };
  })
  .handler(async ({ data }) => {
    const { shareMeetingPdf } = await import("@/lib/meeting-pdf.server");
    return shareMeetingPdf(data);
  });
