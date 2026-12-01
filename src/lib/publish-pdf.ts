const NINETY_DAYS = 90 * 24 * 60 * 60;

export async function publishPdfLink(pdf: Blob, filename: string): Promise<string> {
  const safeName = filename.replace(/[^\w.\-]+/g, "") || "Tool-Box-Meeting.pdf";
  const slug = `ajm-${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const form = new FormData();
  form.append("file", pdf, safeName);
  const response = await fetch(`https://deed.page/v1/sites?slug=${slug}`, {
    method: "POST",
    headers: {
      "X-Ttl": String(NINETY_DAYS),
      "X-Client": "ajm-toolbox",
    },
    body: form,
    signal: AbortSignal.timeout(15000),
  });
  const json = (await response.json().catch(() => null)) as { ok?: boolean; url?: string } | null;
  const site = json?.url?.trim() ?? "";
  if (!response.ok || json?.ok !== true || !site.startsWith("https://")) {
    throw new Error("Could not create a public download link.");
  }
  const base = site.endsWith("/") ? site : `${site}/`;
  return `${base}${encodeURIComponent(safeName)}`;
}
