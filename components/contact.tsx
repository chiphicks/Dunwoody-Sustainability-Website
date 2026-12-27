import { site } from "@/lib/content";

export function ContactEmail() {
  const { email } = site.contact;
  if (email) return <a href={`mailto:${email}`}>{email}</a>;
  return <span className="placeholder-tag">Placeholder: email address coming soon</span>;
}
