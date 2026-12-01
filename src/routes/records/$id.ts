import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/records/$id")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { readMeetingPdf } = await import("@/lib/meeting-pdf.server");
        const record = await readMeetingPdf(params.id);
        if (!record) return new Response("This record was not found.", { status: 404 });
        const copy = new ArrayBuffer(record.pdf.byteLength);
        new Uint8Array(copy).set(record.pdf);
        const filename = record.filename.replace(/"/g, "");
        return new Response(new Blob([copy]), {
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${filename}"`,
            "Cache-Control": "private, max-age=86400",
          },
        });
      },
    },
  },
});
