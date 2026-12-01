import Image from 'next/image';
import { ImageValleyManView } from '@healthkoins/design/images';
import { ActionAppDownload } from './ActionAppDownload';
import BackgroundDotGrid from './BackgroundDotGrid';

export default function ActionRevealBanner() {
  return (
    <section
      id="action-reveal-banner"
      className="action-reveal-banner"
      aria-labelledby="action-reveal-title"
    >
      <BackgroundDotGrid />
      <div className="banner-content">
        <h2 id="action-reveal-title" className="banner-title">
          Turn Knowledge Into <span>Verified Digital Assets</span>
        </h2>
        <p className="banner-description">
          Sync your smartwatch or phone steps with Health Connect &amp; Apple
          Health. Compete in 6-month seasons, climb the rankings, and unlock
          Amazon Vouchers.
        </p>
        <ActionAppDownload />
      </div>
      <Image
        src={ImageValleyManView}
        alt=""
        aria-hidden={true}
        className="banner-image"
        sizes="(max-width: 1280px) 100vw, 1280px"
      />
    </section>
  );
}
