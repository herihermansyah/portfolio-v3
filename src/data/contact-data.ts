export type ContactIconName =
  | "twitter"
  | "tiktok"
  | "youtube"
  | "facebook"
  | "mail"
  | "whatsapp";

export interface ContactItem {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: ContactIconName;
  /** External links open safely in a new tab with rel="noopener noreferrer". */
  external?: boolean;
}

/** Social media profiles displayed on the Contact page. */
export const socialMediaData: ContactItem[] = [
  {
    id: "twitter",
    label: "Twitter",
    value: "@herihermansyah",
    href: "https://twitter.com",
    icon: "twitter",
    external: true,
  },
  {
    id: "tiktok",
    label: "TikTok",
    value: "@herihermansyah",
    href: "https://www.tiktok.com",
    icon: "tiktok",
    external: true,
  },
  {
    id: "youtube",
    label: "YouTube",
    value: "Heri Hermansyah",
    href: "https://www.youtube.com",
    icon: "youtube",
    external: true,
  },
  {
    id: "facebook",
    label: "Facebook",
    value: "Heri Hermansyah",
    href: "https://www.facebook.com",
    icon: "facebook",
    external: true,
  },
];

/** Direct contact channels displayed on the Contact page. */
export const contactMediaData: ContactItem[] = [
  {
    id: "email",
    label: "Email",
    value: "heryhermansyah56@gmail.com",
    href: "mailto:heryhermansyah56@gmail.com",
    icon: "mail",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+62 823-3718-5381",
    href: "https://wa.me/6282337185381",
    icon: "whatsapp",
    external: true,
  },
];

/** Google Maps embed URL for Surabaya, East Java. */
export const contactMapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253292.41501833164!2d112.71268375!3d-7.275619450000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fbf8381ac47f%3A0x3027a76e352be40!2sSurabaya%2C%20East%20Java!5e0!3m2!1sen!2sid!4v1798860444753!5m2!1sen!2sid";
