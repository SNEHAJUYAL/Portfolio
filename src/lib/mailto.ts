// Builds the contact form's mailto: link. Every user value is URL-encoded, so
// line breaks or "&" in a message can't inject extra headers or parameters.
export const MAX = { name: 100, company: 100, message: 1500 };

export const buildMailto = (to: string, f: { name: string; company: string; message: string; email?: string }) => {
  const name = f.name.trim().slice(0, MAX.name);
  const company = f.company.trim().slice(0, MAX.company);
  const subject = `Hello from ${name}${company ? ` (${company})` : ''}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(f.message.trim().slice(0, MAX.message))}`;
};
