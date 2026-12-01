import { o as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as Download, i as Plus, n as Trash2, o as ChevronDown, r as Send } from "../_libs/lucide-react.mjs";
import { n as previewPathPrefix } from "./router-BHXWEm7j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C955rvDq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BUILDINGS = [
	{
		x: 22,
		w: 12,
		h: 26
	},
	{
		x: 36,
		w: 16,
		h: 44
	},
	{
		x: 54,
		w: 11,
		h: 30
	},
	{
		x: 67,
		w: 18,
		h: 62
	},
	{
		x: 87,
		w: 12,
		h: 38
	},
	{
		x: 101,
		w: 20,
		h: 78
	},
	{
		x: 123,
		w: 12,
		h: 46
	},
	{
		x: 137,
		w: 16,
		h: 58
	},
	{
		x: 155,
		w: 11,
		h: 32
	},
	{
		x: 168,
		w: 14,
		h: 22
	}
];
function Skyline() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M8 108 A92 92 0 0 1 192 108",
			fill: "#ffffff",
			stroke: "#111111",
			strokeWidth: "8"
		}),
		BUILDINGS.map((building) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: building.x,
			y: 108 - building.h,
			width: building.w,
			height: building.h,
			fill: "#111111"
		}, `${building.x}-${building.h}`)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "109",
			y: "18",
			width: "3",
			height: "14",
			fill: "#111111"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "14",
			y1: "108",
			x2: "186",
			y2: "108",
			stroke: "#111111",
			strokeWidth: "2.5"
		})
	] });
}
function CompanyMark({ width = 72 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		width,
		viewBox: "0 0 200 116",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skyline, {})
	});
}
function CompanyLogo({ width = 168 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width,
		viewBox: "0 0 200 168",
		role: "img",
		"aria-label": "A. Jacob Masonry Construction",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skyline, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "100",
				y: "128",
				textAnchor: "middle",
				fontFamily: "Arial, Helvetica, sans-serif",
				fontSize: "15",
				fontWeight: "700",
				fill: "#111111",
				children: "A. JACOB MASONRY"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "14",
				y1: "146",
				x2: "48",
				y2: "146",
				stroke: "#111111",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "100",
				y: "150",
				textAnchor: "middle",
				fontFamily: "Arial, Helvetica, sans-serif",
				fontSize: "9",
				letterSpacing: "1.8",
				fill: "#111111",
				children: "CONSTRUCTION"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "152",
				y1: "146",
				x2: "186",
				y2: "146",
				stroke: "#111111",
				strokeWidth: "1.4"
			})
		]
	});
}
function toDatetimeLocalValue(date) {
	const pad = (value) => String(value).padStart(2, "0");
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
function formatMeetingDate(value) {
	if (!value) return "";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return value;
	return new Intl.DateTimeFormat("en-US", {
		month: "numeric",
		day: "numeric",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit"
	}).format(date);
}
function formatMeetingDay(value) {
	if (!value) return "";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return value;
	return new Intl.DateTimeFormat("en-US", {
		month: "numeric",
		day: "numeric",
		year: "numeric"
	}).format(date);
}
function fileStamp(value) {
	const date = value ? new Date(value) : /* @__PURE__ */ new Date();
	const safe = Number.isNaN(date.getTime()) ? /* @__PURE__ */ new Date() : date;
	const pad = (part) => String(part).padStart(2, "0");
	return `${safe.getFullYear()}-${pad(safe.getMonth() + 1)}-${pad(safe.getDate())}`;
}
function isPlaceholder(value) {
	const trimmed = value.trim();
	return !trimmed || trimmed.includes("YOUR_") || trimmed.includes("example.com");
}
var ink = "#111111";
var font = "Arial, Helvetica, sans-serif";
var script = "\"Great Vibes\", \"Segoe Script\", \"Brush Script MT\", cursive";
function Underline({ label, value, signature }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: {
			display: "flex",
			alignItems: "flex-end",
			gap: 6,
			minHeight: signature ? 40 : 26
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			style: {
				fontSize: 13,
				whiteSpace: "nowrap",
				paddingBottom: 2
			},
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: {
				flex: 1,
				display: "flex",
				alignItems: "flex-end",
				minHeight: signature ? 38 : 22,
				borderBottom: `1px solid ${ink}`,
				gap: 4
			},
			children: [value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: {
					fontSize: 13,
					lineHeight: "16px",
					paddingBottom: 2,
					wordBreak: "break-word"
				},
				children: value
			}) : null, signature ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: {
					fontFamily: script,
					fontSize: 28,
					lineHeight: "32px",
					color: ink,
					display: "block",
					maxWidth: "100%",
					overflow: "hidden",
					whiteSpace: "nowrap",
					paddingBottom: 1
				},
				children: signature
			}) : null]
		})]
	});
}
function LinedBlock({ label, text, minLines }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		style: { marginTop: 12 },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: {
				fontSize: 13,
				fontWeight: 700,
				marginBottom: 2
			},
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: {
				minHeight: minLines * 22,
				fontSize: 13,
				lineHeight: "22px",
				whiteSpace: "pre-wrap",
				wordBreak: "break-word",
				backgroundImage: "linear-gradient(transparent 21px, #222222 21px, #222222 22px)",
				backgroundSize: "100% 22px"
			},
			children: text || " "
		})]
	});
}
function RecordSheet({ data }) {
	const rows = data.participants.length > 0 ? data.participants : [{
		name: "",
		signature: ""
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "record-sheet",
		"aria-hidden": "true",
		style: {
			position: "fixed",
			left: -14e3,
			top: 0,
			width: 816,
			minHeight: 1056,
			boxSizing: "border-box",
			padding: "32px 40px 28px",
			background: "#ffffff",
			color: ink,
			fontFamily: font,
			display: "flex",
			flexDirection: "column"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "flex-start",
					gap: 16
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					style: {
						margin: "18px 0 0",
						fontSize: 28,
						lineHeight: 1.1,
						fontWeight: 700,
						fontFamily: font
					},
					children: "Tool Box Meeting Record"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyLogo, { width: 176 })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					display: "grid",
					gridTemplateColumns: "1.25fr 1fr",
					columnGap: 22,
					rowGap: 6,
					marginTop: 8
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Underline, {
						label: "Date and time:",
						value: formatMeetingDate(data.dateTime)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Underline, {
						label: "Location:",
						value: data.location
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Underline, {
						label: "Meeting lead by:",
						value: data.lead
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Underline, {
						label: "Sign:",
						signature: data.leadSignature
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: { marginTop: 6 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Underline, {
					label: "Meeting Subject:",
					value: data.subject
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
				borderTop: `1px solid ${ink}`,
				borderBottom: `1px solid ${ink}`,
				height: 5,
				marginTop: 12
			} }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					textAlign: "center",
					fontWeight: 700,
					fontSize: 13,
					borderBottom: `1px solid ${ink}`,
					padding: "6px 0 3px"
				},
				children: "Participant name and signature"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: { marginTop: 4 },
				children: rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						display: "grid",
						gridTemplateColumns: "1.2fr 1fr",
						columnGap: 18,
						marginTop: 1
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Underline, {
						label: "Name:",
						value: row.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Underline, {
						label: "Signature:",
						signature: row.signature
					})]
				}, `${row.name}-${index}`))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinedBlock, {
				label: "Items Discussed:",
				text: data.discussed,
				minLines: 5
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinedBlock, {
				label: "Problems/Issues identified along with areas:",
				text: data.problems,
				minLines: 4
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinedBlock, {
				label: "Member's Suggestions:",
				text: data.suggestions,
				minLines: 4
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
				flex: 1,
				minHeight: 12
			} }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				style: {
					display: "flex",
					justifyContent: "flex-end",
					alignItems: "flex-end",
					gap: 8,
					marginTop: 10
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					style: {
						fontSize: 12,
						paddingBottom: 2
					},
					children: "Verified & approved by Director - Sign"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						width: 220,
						minHeight: 40,
						borderBottom: `1px solid ${ink}`,
						display: "flex",
						alignItems: "flex-end",
						justifyContent: "flex-start"
					},
					children: data.directorSignature ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						style: {
							fontFamily: script,
							fontSize: 28,
							lineHeight: "32px",
							color: ink,
							display: "block",
							maxWidth: "100%",
							overflow: "hidden",
							whiteSpace: "nowrap"
						},
						children: data.directorSignature
					}) : null
				})]
			})
		]
	});
}
var LETTER_WIDTH = 612;
var LETTER_HEIGHT = 792;
var TARGET_BYTES = 42e4;
async function waitForImages(root) {
	const images = [...root.querySelectorAll("img")];
	await Promise.all(images.map((image) => image.complete ? Promise.resolve() : new Promise((resolve) => {
		image.onload = () => resolve();
		image.onerror = () => resolve();
	})));
}
async function buildRecordPdf(element) {
	const { default: html2canvas } = await import("../_libs/html2canvas.mjs").then((n) => (n.n(), n.t));
	const { jsPDF } = await import("../_libs/jspdf.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	await waitForImages(element);
	try {
		await document.fonts.load("28px \"Great Vibes\"");
		await document.fonts.ready;
	} catch {}
	const previousLeft = element.style.left;
	const previousZ = element.style.zIndex;
	element.style.left = "0px";
	element.style.zIndex = "-1";
	let canvas;
	try {
		canvas = await html2canvas(element, {
			scale: 1.6,
			backgroundColor: "#ffffff",
			logging: false,
			width: element.offsetWidth,
			height: element.offsetHeight,
			windowWidth: 816
		});
	} finally {
		element.style.left = previousLeft;
		element.style.zIndex = previousZ;
	}
	const render = (quality) => {
		const pdf = new jsPDF({
			unit: "pt",
			format: "letter",
			compress: true
		});
		const sliceHeight = Math.max(1, Math.floor(LETTER_HEIGHT / LETTER_WIDTH * canvas.width));
		let offset = 0;
		let page = 0;
		while (offset < canvas.height && page < 6) {
			const height = Math.min(sliceHeight, canvas.height - offset);
			const slice = document.createElement("canvas");
			slice.width = canvas.width;
			slice.height = height;
			const context = slice.getContext("2d");
			if (!context) throw new Error("Could not draw the PDF page.");
			context.fillStyle = "#ffffff";
			context.fillRect(0, 0, slice.width, slice.height);
			context.drawImage(canvas, 0, offset, canvas.width, height, 0, 0, canvas.width, height);
			if (page > 0) pdf.addPage();
			const drawHeight = height / canvas.width * LETTER_WIDTH;
			pdf.addImage(slice.toDataURL("image/jpeg", quality), "JPEG", 0, 0, LETTER_WIDTH, drawHeight);
			offset += height;
			page += 1;
		}
		return pdf.output("blob");
	};
	let blob = render(.72);
	if (blob.size > TARGET_BYTES) blob = render(.52);
	if (blob.size > TARGET_BYTES) blob = render(.4);
	return blob;
}
function downloadBlob(blob, filename) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
function blobToBase64(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onloadend = () => {
			const result = typeof reader.result === "string" ? reader.result : "";
			const comma = result.indexOf(",");
			resolve(comma >= 0 ? result.slice(comma + 1) : result);
		};
		reader.onerror = () => reject(reader.error ?? /* @__PURE__ */ new Error("Could not read the PDF."));
		reader.readAsDataURL(blob);
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var saveMeetingPdf = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input.pdfBase64 !== "string" || input.pdfBase64.length < 80) throw new Error("Missing PDF.");
	if (input.pdfBase64.length > 2e6) throw new Error("That PDF is too large to store.");
	const cleaned = (typeof input.filename === "string" ? input.filename.trim() : "").replace(/[^\w.\- ]+/g, "").slice(0, 80);
	const filename = cleaned ? cleaned.toLowerCase().endsWith(".pdf") ? cleaned : `${cleaned}.pdf` : "Tool-Box-Meeting.pdf";
	return {
		pdfBase64: input.pdfBase64,
		filename
	};
}).handler(createSsrRpc("184fa32c8c3b891fc600f69c6d8ad074d0b15c0e426c4ff1ac263a346a148d44"));
async function sendRecordEmail(options) {
	const { send } = await import("../_libs/emailjs__browser.mjs").then((n) => n.t);
	await send(options.mail.serviceId.trim(), options.mail.templateId.trim(), {
		to_email: options.mail.toEmail.trim(),
		subject: options.subject,
		message: options.message,
		download_url: options.downloadUrl,
		date: options.date,
		location: options.location,
		meeting_subject: options.meetingSubject,
		lead: options.lead,
		participant_count: String(options.participantCount)
	}, { publicKey: options.mail.publicKey.trim() });
}
function explainEmailError(error) {
	const raw = error && typeof error === "object" && "text" in error ? String(error.text) : error instanceof Error ? error.message : "The email could not be sent.";
	if (/50\s?kb|variables size|file size/i.test(raw)) return `${raw} The email should only contain the download link, not the PDF file.`;
	return raw;
}
/**
* EmailJS setup — the record is sent from an Outlook mailbox.
* The free plan is enough: the email contains a download link, not a file.
*
* In the EmailJS dashboard: Email Services → Outlook 365 → Connect account.
* Sign in with the Outlook address that should appear as From, then paste:
*
* EMAILJS_PUBLIC_KEY   Account → Public Key (or API keys)
* EMAILJS_SERVICE_ID   Outlook service "Steve" (already connected)
* EMAILJS_TEMPLATE_ID  Email Templates → the template that receives this form
*
* SUPERINTENDENT_EMAIL is who receives the link. You can also change all four
* from the "Email setup" section on the phone; that copy is saved on the device.
*
* Template checklist (no attachment):
*   To email:  {{to_email}}
*   Subject:   {{subject}}
*   Body:      {{message}}
*   The body already includes the PDF download link.
*/
var EMAILJS_PUBLIC_KEY = "bV9693Y1zhMkgmXjl";
var EMAILJS_SERVICE_ID = "service_lh33vwy";
var EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
/** Change this to the superintendent’s email address. */
var SUPERINTENDENT_EMAIL = "superintendent@example.com";
var NAMES_KEY = "ajm-toolbox-names";
var MAIL_KEY = "ajm-toolbox-mail";
var defaultMailSettings = () => ({
	toEmail: SUPERINTENDENT_EMAIL,
	publicKey: EMAILJS_PUBLIC_KEY,
	serviceId: EMAILJS_SERVICE_ID,
	templateId: EMAILJS_TEMPLATE_ID
});
function loadNames() {
	try {
		const raw = localStorage.getItem(NAMES_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((name) => typeof name === "string");
	} catch {
		return [];
	}
}
function saveNames(names) {
	const cleaned = names.map((name) => name.trim()).filter(Boolean);
	localStorage.setItem(NAMES_KEY, JSON.stringify(cleaned));
}
function clearNames() {
	localStorage.removeItem(NAMES_KEY);
}
function loadMail() {
	try {
		const raw = localStorage.getItem(MAIL_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object") return null;
		const record = parsed;
		const base = defaultMailSettings();
		return {
			toEmail: storedOrDefault(record.toEmail, base.toEmail),
			publicKey: storedOrDefault(record.publicKey, base.publicKey),
			serviceId: storedOrDefault(record.serviceId, base.serviceId),
			templateId: storedOrDefault(record.templateId, base.templateId)
		};
	} catch {
		return null;
	}
}
function saveMail(settings) {
	localStorage.setItem(MAIL_KEY, JSON.stringify(settings));
}
function clearMail() {
	localStorage.removeItem(MAIL_KEY);
}
function storedOrDefault(value, fallback) {
	if (typeof value !== "string" || isPlaceholder(value)) return fallback;
	return value;
}
var emptyErrors = () => ({
	dateTime: false,
	location: false,
	lead: false,
	subject: false
});
function recordDownloadUrl(id) {
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
	return `${window.location.origin}${prefix}/records/${id}`;
}
function seedParticipants() {
	return Array.from({ length: 8 }, (_, index) => ({
		id: `seed-${index}`,
		name: "",
		signed: false
	}));
}
function fieldClass(invalid) {
	return ["h-12 w-full rounded-lg border bg-surface px-3 text-base text-ink outline-none", invalid ? "border-brick" : "border-line focus:border-ink"].join(" ");
}
function ScriptAck({ name, signed, onSign, onClear }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-2 flex items-end gap-2",
		children: [signed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "h-12 shrink-0 rounded-lg border border-line bg-surface px-3 text-sm font-semibold text-ink",
			onClick: onClear,
			children: "Undo"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "h-12 shrink-0 rounded-lg bg-ink px-4 font-semibold text-surface",
			onClick: onSign,
			children: "Sign"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex h-12 min-w-0 flex-1 items-end overflow-hidden border-b border-ink px-1",
			children: signed && name.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate font-script text-3xl leading-none text-ink",
				children: name.trim()
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pb-1 text-sm text-muted",
				children: "Tap Sign to acknowledge"
			})
		})]
	});
}
function MeetingForm() {
	const [dateTime, setDateTime] = (0, import_react.useState)("");
	const [location, setLocation] = (0, import_react.useState)("");
	const [lead, setLead] = (0, import_react.useState)("");
	const [leadSigned, setLeadSigned] = (0, import_react.useState)(false);
	const [subject, setSubject] = (0, import_react.useState)("");
	const [participants, setParticipants] = (0, import_react.useState)(seedParticipants);
	const [discussed, setDiscussed] = (0, import_react.useState)("");
	const [problems, setProblems] = (0, import_react.useState)("");
	const [suggestions, setSuggestions] = (0, import_react.useState)("");
	const [directorName, setDirectorName] = (0, import_react.useState)("");
	const [directorSigned, setDirectorSigned] = (0, import_react.useState)(false);
	const [mail, setMail] = (0, import_react.useState)(defaultMailSettings);
	const [errors, setErrors] = (0, import_react.useState)(emptyErrors);
	const [status, setStatus] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	const setupRef = (0, import_react.useRef)(null);
	const statusRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const saved = loadNames();
		if (saved.length > 0) {
			const count = Math.max(8, saved.length);
			setParticipants(Array.from({ length: count }, (_, index) => ({
				id: `seed-${index}`,
				name: saved[index] ?? "",
				signed: false
			})));
		}
		const storedMail = loadMail();
		if (storedMail) setMail(storedMail);
		setDateTime(toDatetimeLocalValue(/* @__PURE__ */ new Date()));
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		saveNames(participants.map((person) => person.name));
	}, [participants, ready]);
	(0, import_react.useEffect)(() => {
		if (!status) return;
		statusRef.current?.scrollIntoView({ block: "center" });
	}, [status]);
	const namedCount = participants.filter((person) => person.name.trim()).length;
	const signedCount = participants.filter((person) => person.signed).length;
	const mailReady = !isPlaceholder(mail.toEmail) && mail.toEmail.includes("@") && !isPlaceholder(mail.publicKey) && !isPlaceholder(mail.serviceId) && !isPlaceholder(mail.templateId);
	function updateMail(patch) {
		setMail((current) => {
			const next = {
				...current,
				...patch
			};
			saveMail(next);
			return next;
		});
	}
	function validate() {
		const next = {
			dateTime: !dateTime,
			location: !location.trim(),
			lead: !lead.trim(),
			subject: !subject.trim()
		};
		setErrors(next);
		const missing = [
			next.dateTime ? "date and time" : "",
			next.location ? "location" : "",
			next.lead ? "meeting lead" : "",
			next.subject ? "meeting subject" : ""
		].filter(Boolean);
		if (missing.length === 0) return true;
		setStatus({
			kind: "err",
			text: `Add ${missing.join(", ")} before continuing.`
		});
		const focusId = next.dateTime ? "date-time" : next.location ? "location" : next.lead ? "lead-name" : "subject";
		document.getElementById(focusId)?.focus();
		return false;
	}
	async function createPdf() {
		const sheet = document.getElementById("record-sheet");
		if (!(sheet instanceof HTMLElement)) throw new Error("The form layout is not ready yet.");
		return buildRecordPdf(sheet);
	}
	async function onDownload() {
		if (!validate()) return;
		setBusy("pdf");
		setStatus(null);
		try {
			downloadBlob(await createPdf(), `Tool-Box-Meeting-${fileStamp(dateTime)}.pdf`);
			setStatus({
				kind: "ok",
				text: "PDF downloaded. Check your files or downloads."
			});
		} catch (error) {
			setStatus({
				kind: "err",
				text: error instanceof Error ? error.message : "Could not build the PDF."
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
				text: "Add the superintendent email and the three EmailJS values under Email setup. A PDF can still be downloaded."
			});
			return;
		}
		setBusy("send");
		setStatus(null);
		try {
			const pdf = await createPdf();
			const when = formatMeetingDate(dateTime);
			const subjectLine = `A Jacob Masonry Toolbox Talk (${formatMeetingDay(dateTime)})`;
			const downloadUrl = recordDownloadUrl((await saveMeetingPdf({ data: {
				pdfBase64: await blobToBase64(pdf),
				filename: `Tool-Box-Meeting-${fileStamp(dateTime)}.pdf`
			} })).id);
			const message = [
				"Tool Box Meeting Record",
				"",
				`Date: ${when}`,
				`Location: ${location.trim()}`,
				`Subject: ${subject.trim()}`,
				`Meeting lead: ${lead.trim()}`,
				`Participants: ${namedCount}`,
				"",
				"Download the PDF:",
				downloadUrl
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
				participantCount: namedCount
			});
			saveNames(participants.map((person) => person.name));
			setStatus({
				kind: "ok",
				text: `Sent to ${mail.toEmail.trim()}. The email has a link to download the PDF. Crew names are saved for the next time you open this page.`
			});
		} catch (error) {
			setStatus({
				kind: "err",
				text: explainEmailError(error)
			});
		} finally {
			setBusy(null);
		}
	}
	function acknowledge(name, inputId, apply) {
		if (!name.trim()) {
			setStatus({
				kind: "err",
				text: "Enter the name first, then tap Sign to acknowledge."
			});
			document.getElementById(inputId)?.focus();
			return;
		}
		setStatus(null);
		apply();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 bg-brick" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "page-pad mx-auto w-full max-w-xl px-4 pt-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-2xl uppercase leading-none tracking-wide text-ink",
									children: "A. Jacob Masonry"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-semibold uppercase tracking-widest text-brick",
									children: "Construction"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-3 font-display text-4xl leading-none text-ink",
									children: "Tool Box Meeting"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-base text-pretty text-muted",
									children: "Fill this out on site. The PDF matches the paper record."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyMark, { width: 72 })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-6 rounded-xl border border-line bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl leading-none text-ink",
								children: "Meeting"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mt-4 block text-sm font-semibold text-ink",
								htmlFor: "date-time",
								children: "Date and time"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "date-time",
								type: "datetime-local",
								className: `mt-1 ${fieldClass(errors.dateTime)}`,
								value: dateTime,
								onChange: (event) => setDateTime(event.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mt-4 block text-sm font-semibold text-ink",
								htmlFor: "location",
								children: "Location"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "location",
								className: `mt-1 ${fieldClass(errors.location)}`,
								value: location,
								autoComplete: "off",
								onChange: (event) => setLocation(event.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mt-4 block text-sm font-semibold text-ink",
								htmlFor: "lead-name",
								children: "Meeting lead by"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "lead-name",
								className: `mt-1 ${fieldClass(errors.lead)}`,
								value: lead,
								autoComplete: "name",
								onChange: (event) => {
									const name = event.target.value;
									setLead(name);
									if (!name.trim()) setLeadSigned(false);
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm font-semibold text-ink",
								children: "Lead signature"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScriptAck, {
								name: lead,
								signed: leadSigned,
								onSign: () => acknowledge(lead, "lead-name", () => setLeadSigned(true)),
								onClear: () => setLeadSigned(false)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mt-4 block text-sm font-semibold text-ink",
								htmlFor: "subject",
								children: "Meeting subject"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "subject",
								className: `mt-1 ${fieldClass(errors.subject)}`,
								value: subject,
								onChange: (event) => setSubject(event.target.value)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-4 rounded-xl border border-line bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl leading-none text-ink",
								children: "Crew"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted",
								children: [
									namedCount,
									" names · ",
									signedCount,
									" acknowledged. Tap Sign to write the name in script. Names stay on this phone. Acknowledgements do not."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-2 h-11 text-sm font-semibold text-brick",
								onClick: () => {
									if (!window.confirm("Clear the saved crew names on this phone?")) return;
									clearNames();
									setParticipants(seedParticipants());
								},
								children: "Clear saved names"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex flex-col gap-3",
								children: participants.map((person, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-line bg-bg p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-sm font-semibold text-ink",
											htmlFor: `name-${person.id}`,
											children: ["Name ", index + 1]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: `name-${person.id}`,
											className: `mt-1 ${fieldClass(false)}`,
											value: person.name,
											autoComplete: "name",
											placeholder: "Crew member",
											onChange: (event) => {
												const name = event.target.value;
												setParticipants((current) => current.map((row) => row.id === person.id ? {
													...row,
													name,
													signed: name.trim() ? row.signed : false
												} : row));
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-end gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "min-w-0 flex-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScriptAck, {
													name: person.name,
													signed: person.signed,
													onSign: () => acknowledge(person.name, `name-${person.id}`, () => setParticipants((current) => current.map((row) => row.id === person.id ? {
														...row,
														signed: true
													} : row))),
													onClear: () => setParticipants((current) => current.map((row) => row.id === person.id ? {
														...row,
														signed: false
													} : row))
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "mb-0 flex size-12 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink disabled:opacity-40",
												"aria-label": `Remove ${person.name.trim() || `participant ${index + 1}`}`,
												disabled: participants.length <= 1,
												onClick: () => setParticipants((current) => current.filter((row) => row.id !== person.id)),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-5" })
											})]
										})
									]
								}, person.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface font-semibold text-ink",
								onClick: () => setParticipants((current) => [...current, {
									id: `add-${crypto.randomUUID()}`,
									name: "",
									signed: false
								}]),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-5" }), "Add Participant"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-4 rounded-xl border border-line bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl leading-none text-ink",
								children: "Notes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mt-4 block text-sm font-semibold text-ink",
								htmlFor: "discussed",
								children: "Items discussed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "discussed",
								rows: 4,
								className: "mt-1 w-full rounded-lg border border-line bg-surface px-3 py-3 text-base text-ink outline-none focus:border-ink",
								value: discussed,
								onChange: (event) => setDiscussed(event.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mt-4 block text-sm font-semibold text-ink",
								htmlFor: "problems",
								children: "Problems / issues identified along with areas"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "problems",
								rows: 4,
								className: "mt-1 w-full rounded-lg border border-line bg-surface px-3 py-3 text-base text-ink outline-none focus:border-ink",
								value: problems,
								onChange: (event) => setProblems(event.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mt-4 block text-sm font-semibold text-ink",
								htmlFor: "suggestions",
								children: "Member's suggestions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "suggestions",
								rows: 4,
								className: "mt-1 w-full rounded-lg border border-line bg-surface px-3 py-3 text-base text-ink outline-none focus:border-ink",
								value: suggestions,
								onChange: (event) => setSuggestions(event.target.value)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-4 rounded-xl border border-line bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl leading-none text-ink",
								children: "Director approval"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: "Verified & approved by Director"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mt-3 block text-sm font-semibold text-ink",
								htmlFor: "director-name",
								children: "Director name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "director-name",
								className: `mt-1 ${fieldClass(false)}`,
								value: directorName,
								autoComplete: "name",
								onChange: (event) => {
									const name = event.target.value;
									setDirectorName(name);
									if (!name.trim()) setDirectorSigned(false);
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScriptAck, {
								name: directorName,
								signed: directorSigned,
								onSign: () => acknowledge(directorName, "director-name", () => setDirectorSigned(true)),
								onClear: () => setDirectorSigned(false)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						ref: setupRef,
						className: "mt-4 rounded-xl border border-line bg-surface",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
							className: "flex items-center justify-between gap-3 px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-display text-2xl leading-none text-ink",
								children: "Email setup"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm text-muted",
								children: mailReady ? `From your Outlook mailbox to ${mail.toEmail}` : "Connect Outlook before Send to Superintendent"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "chevron size-5 shrink-0 text-ink" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 pb-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
									className: "list-decimal space-y-2 pl-5 text-sm text-pretty text-ink",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"Create an account at",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												className: "font-semibold text-brick underline",
												href: "https://www.emailjs.com/",
												target: "_blank",
												rel: "noreferrer",
												children: "emailjs.com"
											}),
											"."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"Outlook is already connected as ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Steve" }),
											". Service ID",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "service_lh33vwy" }),
											" is filled in below. That mailbox is the From address."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"Create a template. Set To to ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "{{to_email}}" }),
											", Subject to ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "{{subject}}" }),
											", and the body to ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "{{message}}" }),
											". Do not add an attachment. The message already includes the PDF download link, so the free plan is enough."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "The public key and Outlook service ID are filled in. Paste the Template ID below." })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mt-4 block text-sm font-semibold text-ink",
									htmlFor: "to-email",
									children: "Superintendent email"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "to-email",
									type: "email",
									autoComplete: "email",
									className: `mt-1 ${fieldClass(false)}`,
									value: mail.toEmail,
									onChange: (event) => updateMail({ toEmail: event.target.value })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mt-3 block text-sm font-semibold text-ink",
									htmlFor: "public-key",
									children: "EMAILJS_PUBLIC_KEY"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "public-key",
									className: `mt-1 ${fieldClass(false)}`,
									value: mail.publicKey,
									autoComplete: "off",
									onChange: (event) => updateMail({ publicKey: event.target.value })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mt-3 block text-sm font-semibold text-ink",
									htmlFor: "service-id",
									children: "EMAILJS_SERVICE_ID"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "service-id",
									className: `mt-1 ${fieldClass(false)}`,
									value: mail.serviceId,
									autoComplete: "off",
									onChange: (event) => updateMail({ serviceId: event.target.value })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mt-3 block text-sm font-semibold text-ink",
									htmlFor: "template-id",
									children: "EMAILJS_TEMPLATE_ID"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "template-id",
									className: `mt-1 ${fieldClass(false)}`,
									value: mail.templateId,
									autoComplete: "off",
									onChange: (event) => updateMail({ templateId: event.target.value })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "mt-3 h-11 text-sm font-semibold text-brick",
									onClick: () => {
										clearMail();
										setMail(defaultMailSettings());
									},
									children: "Reset to built-in defaults"
								})
							]
						})]
					}),
					status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						ref: statusRef,
						role: "status",
						className: `mt-4 rounded-lg border px-3 py-3 text-sm font-semibold ${status.kind === "ok" ? "border-line bg-surface text-ink" : "border-brick bg-surface text-brick"}`,
						children: status.text
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "dock fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex w-full max-w-xl gap-2 px-4 pt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex h-12 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-3 font-semibold text-ink disabled:opacity-50",
						disabled: busy !== null,
						onClick: () => void onDownload(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-5" }), busy === "pdf" ? "Preparing…" : "Download PDF"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-brick px-3 font-semibold text-brick-ink disabled:opacity-50",
						disabled: busy !== null,
						onClick: () => void onSend(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-5" }), busy === "send" ? "Sending…" : "Send to Superintendent"]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordSheet, { data: {
				dateTime,
				location: location.trim(),
				lead: lead.trim(),
				leadSignature: leadSigned ? lead.trim() : "",
				subject: subject.trim(),
				participants: participants.map((person) => ({
					name: person.name.trim(),
					signature: person.signed ? person.name.trim() : ""
				})),
				discussed,
				problems,
				suggestions,
				directorSignature: directorSigned ? directorName.trim() : ""
			} })
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeetingForm, {});
}
//#endregion
export { Home as component };
