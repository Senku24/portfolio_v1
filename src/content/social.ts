import type { ContactChannel, SocialLink } from "@/types/content";

/** Replace placeholder URLs and email before going live. */
export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/yourusername",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/yourusername",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:YOUR_EMAIL@example.com",
    icon: "mail",
  },
];

export const contactChannels: ContactChannel[] = [
  {
    type: "email",
    label: "Email me",
    href: "mailto:YOUR_EMAIL@example.com",
  },
  {
    type: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/yourusername",
  },
  {
    type: "github",
    label: "GitHub",
    href: "https://github.com/yourusername",
  },
  {
    type: "resume",
    label: "Download resume",
    href: "/resume.pdf",
  },
];
