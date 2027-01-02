import { site } from "@/lib/content";

export function ContactEmail() {
  const { email } = site.contact;
  return <a href={`mailto:${email}`}>{email}</a>;
}
