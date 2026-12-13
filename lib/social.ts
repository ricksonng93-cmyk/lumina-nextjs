/**
 * Réseaux sociaux officiels de LUMINA Creative Group, dans l'ordre d'affichage.
 * Source unique : pied de page, page Contact et JSON-LD Organization (sameAs).
 */
export type SocialNetwork = "linkedin" | "instagram" | "facebook" | "tiktok";

export const SOCIAL_LINKS: { network: SocialNetwork; name: string; href: string }[] = [
  { network: "linkedin",  name: "LinkedIn",  href: "https://www.linkedin.com/company/lumina-cg/" },
  { network: "instagram", name: "Instagram", href: "https://www.instagram.com/lumina.creativegrp/" },
  { network: "facebook",  name: "Facebook",  href: "https://www.facebook.com/luminacreativegroup/" },
  { network: "tiktok",    name: "TikTok",    href: "https://www.tiktok.com/@lumina.creativegr" },
];
