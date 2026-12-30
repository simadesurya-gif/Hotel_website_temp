import Image from 'next/image';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';

interface PageHeroProps {
  kicker?: string;
  title: string;
  body?: string;
  image: string;
  imageAlt: string;
  breadcrumb?: Crumb[];
  /** Posisi fokus gambar (object-position), mis. "center 60%". */
  position?: string;
}

export function PageHero({ kicker, title, body, image, imageAlt, breadcrumb, position = 'center' }: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[62vh] items-end overflow-hidden bg-forest-deep pt-32 pb-14 text-ivory lg:min-h-[68vh] lg:pb-20">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/35" aria-hidden />
      <div className="container-x relative z-10">
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="mb-7">
            <Breadcrumbs items={breadcrumb} />
          </div>
        )}
        {kicker && (
          <p className="eyebrow flex items-center gap-3 text-brass-light">
            <span className="inline-block h-px w-8 bg-brass-light/70" aria-hidden />
            {kicker}
          </p>
        )}
        <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.6rem,6.4vw,5.4rem)] leading-[0.98] font-medium text-balance">
          {title}
        </h1>
        {body && <p className="mt-6 max-w-2xl text-[0.98rem] leading-relaxed text-ivory/75">{body}</p>}
      </div>
    </section>
  );
}
