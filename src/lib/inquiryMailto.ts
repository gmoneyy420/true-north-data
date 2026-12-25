import { CONTACT_EMAIL } from "@/lib/packs";

export type InquiryDraft = {
  subject: string;
  body: string;
  mailto: string;
  text: string;
};

export function buildInquiry(subject: string, lines: Array<string | null | undefined>): InquiryDraft {
  const body = lines.filter((line): line is string => Boolean(line && line.trim())).join("\n");
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const text = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`;
  return { subject, body, mailto, text };
}

export function openMailDraft(mailto: string) {
  const link = document.createElement("a");
  link.href = mailto;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy copy path.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}
