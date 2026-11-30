import { type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { buttonVariants } from '@healthkoins/design/components/button';
import { Flame, ShieldCheck } from '@healthkoins/design/icons';
import {
  ImageGrass1,
  ImageGrass2,
  ImageMountains,
  ImageRank3,
  ImageRank4,
  ImageRank5,
  ImageRunner,
  ImageValleyView,
  ImageVault
} from '@healthkoins/design/images';
import '@/styles/AuthLayout.css';
import { type TYPE_Route } from '../constants/ROUTES';

export default function AuthLayout({
  title,
  description,
  footerLabel,
  route,
  children
}: {
  title: string;
  description: string;
  footerLabel: string;
  route: TYPE_Route;
  children: ReactNode;
}) {
  return (
    <div id="layout-auth" className="layout-auth">
      <div className="container">
        <div className="auth-data">
          <div className="data-visual">
            <Image
              src={ImageMountains}
              alt=""
              aria-hidden={true}
              className="visual-castle"
              sizes="15vw"
            />
            <Image
              src={ImageValleyView}
              alt=""
              aria-hidden={true}
              className="visual-landscape"
              sizes="50vw"
            />
            <Image
              src={ImageRunner}
              alt="A HealthKoins runner wearing a glowing smartwatch"
              className="data-image"
              sizes="(max-width: 768px) 100vw, 40vw"
              priority={true}
            />
            <Image
              src={ImageGrass1}
              alt=""
              aria-hidden={true}
              className="visual-grass grass-left"
              sizes="25vw"
            />
            <Image
              src={ImageGrass2}
              alt=""
              aria-hidden={true}
              className="visual-grass grass-right"
              sizes="25vw"
            />
            <Image
              src={ImageVault}
              alt=""
              aria-hidden={true}
              className="visual-vault"
              sizes="15vw"
            />
            <span className="visual-chip chip-streak">
              <Flame aria-hidden={true} />
              12-day streak
            </span>
            <span className="visual-chip chip-verified">
              <ShieldCheck aria-hidden={true} />
              Verified activity
            </span>
            <ul className="visual-badges" aria-label="Rank badges">
              {[ImageRank5, ImageRank4, ImageRank3].map((badge, index) => (
                <li key={badge.src}>
                  <Image
                    src={badge}
                    alt={`Rank badge tier ${index + 1}`}
                    className="badge-image"
                    sizes="56px"
                  />
                </li>
              ))}
            </ul>
          </div>
          <div className="data-body">
            <h1 className="body-title">{title}</h1>
            <p className="body-description">{description}</p>
            <div className="body-content">{children}</div>
            <div className="body-footer">
              <span>{footerLabel}</span>
              <Link
                href={route.href}
                className={buttonVariants({ variant: 'link' })}
              >
                {route.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
