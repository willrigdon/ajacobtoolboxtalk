import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/meeting-pdf-Cw7DJDvv.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var saveMeetingPdf_createServerFn_handler = createServerRpc({
	id: "184fa32c8c3b891fc600f69c6d8ad074d0b15c0e426c4ff1ac263a346a148d44",
	name: "saveMeetingPdf",
	filename: "src/lib/meeting-pdf.ts"
}, (opts) => saveMeetingPdf.__executeServer(opts));
var saveMeetingPdf = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input.pdfBase64 !== "string" || input.pdfBase64.length < 80) throw new Error("Missing PDF.");
	if (input.pdfBase64.length > 2e6) throw new Error("That PDF is too large to store.");
	const cleaned = (typeof input.filename === "string" ? input.filename.trim() : "").replace(/[^\w.\- ]+/g, "").slice(0, 80);
	const filename = cleaned ? cleaned.toLowerCase().endsWith(".pdf") ? cleaned : `${cleaned}.pdf` : "Tool-Box-Meeting.pdf";
	return {
		pdfBase64: input.pdfBase64,
		filename
	};
}).handler(saveMeetingPdf_createServerFn_handler, async ({ data }) => {
	const { storeMeetingPdf } = await import("./meeting-pdf.server-BOauc9w0.mjs");
	return storeMeetingPdf(data);
});
//#endregion
export { saveMeetingPdf_createServerFn_handler };
