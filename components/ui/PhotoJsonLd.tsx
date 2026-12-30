const SITE = "https://tech.menahishayan.com";

type JsonLdPhoto = { src: string; caption: string; credit?: string };

export function PhotoJsonLd({ photos }: { photos: JsonLdPhoto[] }) {
  const data = photos.map((photo) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: `${SITE}${photo.src}`,
    caption: photo.caption,
    ...(photo.credit && {
      creditText: photo.credit,
      creator: { "@type": "Person", name: photo.credit },
    }),
  }));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
