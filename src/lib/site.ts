/** Settings for the demo. Change these in one place. */
export const site = {
  name: "Msingi Construction & Engineering",
  /**
   * The live address, without a trailing slash, e.g. "https://msingi.example.com".
   * Set it once the site is deployed: WhatsApp and social previews need a full image address.
   */
  url: "",
  creator: {
    name: "Yvonne Gichovi",
    url: "https://www.yvonnegichovi.com/",
    whatsapp: "254716684272",
    whatsappDisplay: "+254 716 684 272",
  },
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.creator.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const websiteEnquiryLink = whatsappLink(
  "Hello Yvonne, I saw the Msingi construction website concept and would like to discuss a website for my company.",
);

interface PageHead {
  title: string;
  description: string;
  path: string;
  /** Full image address. Defaults to the shared Msingi preview once `site.url` is set. */
  image?: string;
}

export function pageHead({ title, description, path, image }: PageHead) {
  const baseUrl: string = site.url;
  const fullTitle = `${title} | Msingi Construction & Engineering`;
  const previewImage = image ?? (baseUrl ? `${baseUrl}/msingi-share.jpg` : undefined);

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      ...(baseUrl ? [{ property: "og:url", content: `${baseUrl}${path}` }] : []),
      ...(previewImage
        ? [
            { property: "og:image", content: previewImage },
            { name: "twitter:image", content: previewImage },
          ]
        : []),
    ],
    links: baseUrl ? [{ rel: "canonical", href: `${baseUrl}${path}` }] : [],
  };
}
