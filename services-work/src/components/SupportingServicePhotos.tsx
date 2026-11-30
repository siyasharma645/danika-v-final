import Image from 'next/image';

type SupportingPhoto = { src: string; alt: string };
const supportingPhotos: Record<string, SupportingPhoto[]> = {
  'drain-cleaning': [
    { src: '/images/additional/drain-cable-cleaning.webp', alt: 'A Danika plumber using a drain-cleaning cable at a floor drain.' },
    { src: '/images/additional/floor-drain-service.webp', alt: 'A Danika plumber feeding a drain-cleaning cable into a floor drain.' },
  ],
  'pipe-repair': [
    { src: '/images/additional/crawlspace-pipe-inspection.webp', alt: 'A Danika plumber inspecting exposed water piping in a crawl space.' },
  ],
  'water-heater-service': [
    { src: '/images/additional/water-heater-equipment.webp', alt: 'A residential tank water heater and its copper pipe connections.' },
    { src: '/images/additional/water-heater-maintenance.webp', alt: 'A Danika plumber maintaining a residential tank water heater.' },
  ],
};

export function SupportingServicePhotos({ slug }: { slug: string }) {
  const photos = supportingPhotos[slug];
  if (!photos?.length) return null;
  return (
    <section className="section surface surface-cream bg-cream" aria-label="Additional service photos">
      <div className="container-x">
        <p className="eyebrow">A closer look</p>
        <h2 className="h2">More of the work</h2>
        <p className="lead">Additional views of the tools, equipment and service work involved.</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <figure key={photo.src} className="overflow-hidden rounded-card border border-line bg-white shadow-card">
              <div className="relative aspect-[3/2]">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" loading="lazy" />
              </div>
              <figcaption className="px-4 py-3 text-xs font-semibold text-fg-soft">Illustrative service photo</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
