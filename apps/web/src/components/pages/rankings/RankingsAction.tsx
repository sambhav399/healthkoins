import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@healthkoins/design/components/badge';
import { buttonVariants } from '@healthkoins/design/components/button';
import { ArrowRightIcon, TrophyIcon } from '@healthkoins/design/icons';
import {
  ImageRank1,
  ImageRank2,
  ImageRank3,
  ImageVault
} from '@healthkoins/design/images';
import BackgroundDotGrid from '@/components/shared/BackgroundDotGrid';
import ROUTES from '@/constants/ROUTES';
import '@/styles/pages/rankings/RankingsAction.css';

const RANK_BADGES = [ImageRank2, ImageRank1, ImageRank3];

export default function RankingsAction() {
  return (
    <section
      id="rankings-action"
      className="rankings-action"
      aria-labelledby="rankings-action-title"
    >
      <BackgroundDotGrid />
      <div className="action-content">
        <Badge variant="outline" className="action-badge">
          <TrophyIcon data-icon="inline-start" aria-hidden={true} />
          Season open
        </Badge>
        <h2 id="rankings-action-title" className="action-title">
          Your name belongs in the <span>Hall of Fame</span>
        </h2>
        <p className="action-description">
          Every verified step earns HealthKoins. Climb from The Wanderer to The
          Cosmic Deity and claim your spot among the top players.
        </p>
        <div className="action-buttons">
          <Link
            href={ROUTES.SIGN_UP.href}
            className={buttonVariants({ size: 'lg' })}
          >
            Join The Legacy
            <ArrowRightIcon data-icon="inline-end" aria-hidden={true} />
          </Link>
          <Link
            href={ROUTES.SIGN_IN.href}
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            {ROUTES.SIGN_IN.label}
          </Link>
        </div>
      </div>
      <div className="action-visual">
        <ul className="visual-badges" aria-label="Top rank badges">
          {RANK_BADGES.map((badge) => (
            <li key={badge.src}>
              <Image src={badge} alt="" className="badge-image" sizes="80px" />
            </li>
          ))}
        </ul>
        <Image
          src={ImageVault}
          alt="A treasure chest full of HealthKoins"
          className="visual-vault"
          sizes="(max-width: 1024px) 80vw, 30vw"
        />
      </div>
    </section>
  );
}
