import type { Locale, ServiceIntentId } from '../types/portfolio';

const INTENT_SUBJECTS: Record<Locale, Record<ServiceIntentId, string>> = {
  vi: {
    hiring: 'Trao đổi cơ hội Tuyển dụng / Thực tập — Portfolio Thinh.Raccoon.Dev',
    landing: 'Yêu cầu hợp tác làm Landing Page sáng tạo — Portfolio Thinh.Raccoon.Dev',
    fullstack: 'Yêu cầu phát triển Web App Full-stack — Portfolio Thinh.Raccoon.Dev',
    other: 'Liên hệ trao đổi dự án — Portfolio Thinh.Raccoon.Dev',
  },
  en: {
    hiring: 'Hiring / Internship Inquiry — Thinh.Raccoon.Dev Portfolio',
    landing: 'Creative Landing Page Inquiry — Thinh.Raccoon.Dev Portfolio',
    fullstack: 'Full-stack Web App Inquiry — Thinh.Raccoon.Dev Portfolio',
    other: 'Project Collaboration Inquiry — Thinh.Raccoon.Dev Portfolio',
  },
};

export interface InquiryParams {
  locale: Locale;
  intent: ServiceIntentId;
  senderName: string;
  message: string;
}

export function buildFormattedInquiry({
  locale,
  intent,
  senderName,
  message,
}: InquiryParams): string {
  const cleanName = senderName.trim();
  const cleanMsg = message.trim();
  const subject = INTENT_SUBJECTS[locale][intent];

  if (locale === 'vi') {
    const greeting = cleanName
      ? `Chào Lại Văn Thịnh, mình là ${cleanName}.`
      : 'Chào Lại Văn Thịnh,';
    const body =
      cleanMsg ||
      'Mình vừa xem portfolio của bạn và muốn trao đổi thêm về cơ hội hợp tác sắp tới.';
    return `${greeting}\n\nChủ đề: ${subject}\n${body}`;
  }

  const greeting = cleanName
    ? `Hi Lại Văn Thịnh, I'm ${cleanName}.`
    : 'Hi Lại Văn Thịnh,';
  const body =
    cleanMsg ||
    'I just checked out your portfolio and would love to discuss a potential collaboration or role.';
  return `${greeting}\n\nTopic: ${subject}\n${body}`;
}

export function buildGmailComposeUrl(
  params: InquiryParams & { to: string }
): string {
  const subject = INTENT_SUBJECTS[params.locale][params.intent];
  const body = buildFormattedInquiry(params);
  const query = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: params.to,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${query.toString()}`;
}

export async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea selection copy.
  }

  try {
    if (typeof document !== 'undefined' && typeof document.execCommand === 'function') {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    }
  } catch {
    return false;
  }

  return false;
}
