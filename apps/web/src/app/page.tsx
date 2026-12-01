import Image from 'next/image';
import Link from 'next/link';
import { DataBlog } from '@healthkoins/config/DataBlog';
import { DataFAQ, type Type_FAQ } from '@healthkoins/config/DataFAQ';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@healthkoins/design/components/accordion';
import { Badge } from '@healthkoins/design/components/badge';
import { buttonVariants } from '@healthkoins/design/components/button';
import { Progress } from '@healthkoins/design/components/progress';
import {
  Activity,
  ArrowRight,
  Bot,
  CalendarDays,
  Flame,
  Gift,
  ShieldCheck,
  Trophy,
  Watch
} from '@healthkoins/design/icons';
import {
  ImageGrass1,
  ImageGrass2,
  ImageMountains,
  ImageRank1,
  ImageRank2,
  ImageRank3,
  ImageRank4,
  ImageRank5,
  ImageRunner,
  ImageValleyManView,
  ImageValleyView,
  ImageVault,
  LogoImageAmazon
} from '@healthkoins/design/images';
import { cn } from '@healthkoins/design/lib/utils';
import { ActionAppDownload } from '@/components/ActionAppDownload';
import BackgroundDotGrid from '@/components/BackgroundDotGrid';
import HomeEarningsCalculator from '@/components/HomeEarningsCalculator';
import TiltScene from '@/components/TiltScene';
import ROUTES from '@/constants/ROUTES';
import { renderText } from '@/utils/renderText';
import '@/styles/PAGE_Home.css';

export const metadata = {
  title: ROUTES.HOME.title,
  description: ROUTES.HOME.description
};

const ARTICLES = [...DataBlog.data]
  .sort((a, b) => b.publishDate.localeCompare(a.publishDate))
  .slice(0, 3);

const HOME_FAQS: readonly Type_FAQ[] = (() => {
  const faqs: Type_FAQ[] = [];
  for (const group of DataFAQ.data) {
    faqs.push(...group.data);
  }
  return faqs.slice(0, 4);
})();

const FEATURES = [
  {
    icon: <CalendarDays className="feature-icon-symbol" aria-hidden={true} />,
    badge: '180-Day Cycle',
    title: '6-Month Seasons & Vouchers',
    description:
      'Hit 30,000 coins across your 180-day season to claim a ₹1,000 / $12 USD Amazon Gift Voucher. Seasonal resets keep leaderboards fresh and competitive.',
    pillars: ['Goal Gradient', 'Real Rewards']
  },
  {
    icon: <Trophy className="feature-icon-symbol" aria-hidden={true} />,
    badge: 'PvP & AI Duels',
    title: '1v1 Battle Arena',
    description:
      'Challenge rivals or train against “The Ranger” AI bot. Our interactive tug-of-war step meter reflects every footstep in real-time.',
    pillars: ['Social Facilitation', 'Real-time Sync']
  },
  {
    icon: <Watch className="feature-icon-symbol" aria-hidden={true} />,
    badge: 'Health Connect & HealthKit',
    title: 'Universal Smartwatch Sync',
    description:
      'Connect Apple Watch, Garmin, Zepp / Amazfit, Fitbit, Noise, and boAt via Google Health Connect and Apple HealthKit. Zero battery drain.',
    pillars: ['Multi-Device', 'Deduplicated Steps']
  },
  {
    icon: <Activity className="feature-icon-symbol" aria-hidden={true} />,
    badge: 'Tiers of Glory',
    title: 'Avatar Evolution',
    description:
      'Turn consistent movement into visible progress as your activity earns coins and advances your avatar.',
    pillars: ['RPG Identity', 'Prestige Resets']
  },
  {
    icon: <Bot className="feature-icon-symbol" aria-hidden={true} />,
    badge: 'AI Coaching',
    title: 'AI Health Insights',
    description:
      'Receive personalized activity insights, recovery scores, and metabolic breakdown calculated from your daily steps and active caloric expenditure.',
    pillars: ['Evidence-Based', 'Calorie Burn Analytics']
  },
  {
    icon: <Flame className="feature-icon-symbol" aria-hidden={true} />,
    badge: 'Daily Quests & Spins',
    title: 'Streak Defense & Spin Wheel',
    description:
      'Protect your hard-earned streaks with streak freezes and 7-day comeback missions. Open mystery boxes and spin the prize wheel for coin multipliers.',
    pillars: ['Loss Aversion', 'Variable Reinforcement']
  }
];

const HERO_STATS = [
  { value: '10 HK', label: 'Per 1,000 steps' },
  { value: '30,000', label: 'Coins per voucher' },
  { value: '180', label: 'Days per season' }
];

const RANK_BADGES = [
  ImageRank1,
  ImageRank2,
  ImageRank3,
  ImageRank4,
  ImageRank5
];

const STEPS = [
  {
    icon: <Watch className="step-icon-symbol" aria-hidden={true} />,
    title: 'Sync Your Wearable',
    description:
      'Connect Health Connect (Android) or Apple Health (iOS). Works effortlessly with smartwatches from Apple, Garmin, Zepp / Amazfit, Noise, and boAt.'
  },
  {
    icon: <Activity className="step-icon-symbol" aria-hidden={true} />,
    title: 'Walk, Duel & Quest',
    description:
      'Earn 10 coins per 1,000 steps and 1 coin per 10 active calories. Challenge rivals in 1v1 PvP battles and claim daily quest multipliers.'
  },
  {
    icon: <Gift className="step-icon-symbol" aria-hidden={true} />,
    title: 'Redeem Amazon Vouchers',
    description:
      'Accumulate 30,000 coins across your 6-month season to unlock ₹1,000 / $12 Amazon Gift Cards, or spin the prize wheel for instant gear perks.'
  }
];

export default function Home() {
  return (
    <div id="page-home" className="home-page">
      <section className="home-hero">
        <BackgroundDotGrid />
        <div className="container">
          <div className="hero-layout">
            <div className="hero-copy">
              <Badge variant="outline" className="hero-badge">
                <span className="badge-indicator" />
                Season 1 rewards are live
              </Badge>
              <h1 className="hero-title">
                Turn Every Step Into{' '}
                <span className="title-highlight">Real Digital Assets</span>
              </h1>
              <p className="hero-description">
                The world&apos;s premier gamified walking economy. Compete in
                6-month seasons, battle rivals in 1v1 step duels, sync your
                smartwatch seamlessly, and redeem 30,000 coins for Amazon Gift
                Vouchers (₹1,000 / $12).
              </p>
              <div className="hero-actions">
                <Link
                  href={ROUTES.SIGN_UP.href}
                  className={cn(
                    buttonVariants({ variant: 'default', size: 'lg' }),
                    'hero-action'
                  )}
                >
                  Start Earning Today
                  <ArrowRight aria-hidden={true} />
                </Link>
                <Link
                  href={ROUTES.RANKINGS.href}
                  className={cn(
                    buttonVariants({ variant: 'outline', size: 'lg' }),
                    'hero-action'
                  )}
                >
                  <Trophy aria-hidden={true} />
                  Global Leaderboard
                </Link>
              </div>
              <dl className="hero-stats">
                {HERO_STATS.map((stat) => (
                  <div className="stat-item" key={stat.label}>
                    <dt className="stat-label">{stat.label}</dt>
                    <dd className="stat-value">{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="hero-downloads">
                <p className="downloads-label">Get started on mobile</p>
                <ActionAppDownload className="home-app-downloads" />
              </div>
            </div>

            <TiltScene className="hero-showcase">
              <Image
                src={ImageRunner}
                alt="A HealthKoins runner wearing a glowing smartwatch"
                priority={true}
                className="showcase-image"
                sizes="(max-width: 1024px) 80vw, 40vw"
                data-tilt-depth="1"
              />
              <span className="showcase-chip chip-streak">
                <Flame className="chip-icon" aria-hidden={true} />
                12-day streak
              </span>
              <span className="showcase-chip chip-verified">
                <ShieldCheck className="chip-icon" aria-hidden={true} />
                Verified activity
              </span>
              <div className="season-card">
                <div className="card-header">
                  <div className="header-data">
                    <Badge variant="secondary">Active season challenge</Badge>
                    <h2 className="header-title">Season 1 · 180-Day Sprint</h2>
                  </div>
                  <div className="header-coupon">
                    <span className="coupon-logo">
                      <Image
                        src={LogoImageAmazon}
                        alt="Amazon"
                        className="coupon-image"
                        sizes="96px"
                      />
                    </span>
                    <span className="coupon-value">
                      <Gift aria-hidden={true} />
                      Worth $12
                    </span>
                  </div>
                </div>
                <div className="card-progress">
                  <div className="progress-labels">
                    <span>
                      <strong>22,500</strong> / 30,000 coins
                    </span>
                    <span>Top 5% pace</span>
                  </div>
                  <Progress
                    value={75}
                    aria-label="Season progress toward the voucher target"
                  />
                </div>
              </div>
            </TiltScene>
          </div>
          <Image
            src={ImageValleyManView}
            alt=""
            aria-hidden={true}
            className="hero-landscape"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>
      </section>

      <section className="home-calculator-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-eyebrow">Interactive forecast</span>
            <h2 className="section-title">Estimate Your Seasonal Earnings</h2>
            <p className="section-description">
              Set your average daily steps to see an estimate of your coins and
              seasonal voucher progress.
            </p>
          </div>
          <div className="calculator-stage">
            <HomeEarningsCalculator />
            <Image
              src={ImageGrass1}
              alt=""
              aria-hidden={true}
              className="stage-grass grass-left"
              sizes="50vw"
            />
            <Image
              src={ImageGrass2}
              alt=""
              aria-hidden={true}
              className="stage-grass grass-right"
              sizes="50vw"
            />
          </div>
        </div>
      </section>

      <section className="home-features-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-eyebrow">Engine features</span>
            <h2 className="section-title">Built for Serious Habit Formation</h2>
            <p className="section-description">
              Every screen, quest, and battle is scientifically engineered to
              eliminate workout procrastination.
            </p>
          </div>
          <ul className="feature-grid">
            {FEATURES.map((feature) => (
              <li className="feature-card" key={feature.title}>
                <div className="feature-header">
                  <span className="feature-icon">{feature.icon}</span>
                  <Badge variant="secondary">{feature.badge}</Badge>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <ul className="feature-pillars">
                  {feature.pillars.map((pillar) => (
                    <li key={pillar}>
                      <Badge variant="outline">{pillar}</Badge>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-rankings-section">
        <div className="container">
          <div className="rankings-card">
            <div className="rankings-copy">
              <span className="section-eyebrow">Live Meta-Rankings</span>
              <h2 className="rankings-title">The Global Elite 100 Arena</h2>
              <p className="rankings-description">
                Compete against the most dedicated walkers worldwide. Verified
                steps sync every minute, updating dynamic podium positions and
                unlocking seasonal honors.
              </p>
              <ul className="rankings-tiers" aria-label="Rank badges">
                {RANK_BADGES.map((badge, index) => (
                  <li key={badge.src}>
                    <Image
                      src={badge}
                      alt={`Rank badge tier ${index + 1}`}
                      className="tier-image"
                      sizes="64px"
                    />
                  </li>
                ))}
              </ul>
              <Link
                href={ROUTES.RANKINGS.href}
                className={cn(
                  buttonVariants({ variant: 'default', size: 'lg' }),
                  'rankings-action'
                )}
              >
                View Live Rankings
                <ArrowRight aria-hidden={true} />
              </Link>
            </div>
            <div className="rankings-visual">
              <Image
                src={ImageMountains}
                alt="The HealthKoins castle at the summit of the arena"
                className="rankings-image"
                sizes="(max-width: 1024px) 80vw, 40vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="home-steps-section">
        <div className="container">
          <div className="steps-layout">
            <div className="steps-copy">
              <div className="section-heading align-start">
                <span className="section-eyebrow">Getting started</span>
                <h2 className="section-title">From Wanderer to Legend</h2>
                <p className="section-description">
                  Three seamless steps to convert your physical effort into
                  verifiable digital assets.
                </p>
              </div>
              <ol className="steps-list">
                {STEPS.map((step) => (
                  <li className="step-item" key={step.title}>
                    <div className="step-header">
                      <span className="step-icon">{step.icon}</span>
                      <h3 className="step-title">{step.title}</h3>
                    </div>
                    <p className="step-description">{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="steps-visual">
              <Image
                src={ImageVault}
                alt="A treasure chest overflowing with HealthKoins rewards"
                className="steps-image"
                sizes="(max-width: 1024px) 80vw, 40vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="home-knowledge-section">
        <div className="container">
          <div className="knowledge-heading">
            <div className="section-heading align-start">
              <span className="section-eyebrow">{ROUTES.BLOG.badge}</span>
              <h2 className="section-title">{ROUTES.BLOG.pageTitle}</h2>
              <p className="section-description">
                Peer-reviewed evidence on exercise physiology, smartwatch
                precision, and habit psychology.
              </p>
            </div>
            <Link
              href={ROUTES.BLOG.href}
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'knowledge-all-link'
              )}
            >
              Explore All Research
              <ArrowRight aria-hidden={true} />
            </Link>
          </div>
          <ul className="knowledge-grid">
            {ARTICLES.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`${ROUTES.BLOG.href}/${article.slug}`}
                  className="knowledge-card"
                >
                  <Badge variant="secondary">{article.category}</Badge>
                  <h3 className="knowledge-title">{article.title}</h3>
                  <p className="knowledge-description">{article.description}</p>
                  <span className="knowledge-meta">
                    {article.readTime} min read
                    <ArrowRight
                      className="knowledge-meta-icon"
                      aria-hidden={true}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-faq-section">
        <div className="container">
          <div className="faq-layout">
            <div className="faq-copy">
              <div className="section-heading align-start">
                <span className="section-eyebrow">{ROUTES.FAQ.badge}</span>
                <h2 className="section-title">{ROUTES.FAQ.pageTitle}</h2>
                <p className="section-description">
                  Quick answers about seasons, coins, wearables, and rewards.
                </p>
              </div>
              <Link href={ROUTES.FAQ.href} className="home-faq-link">
                See all frequently asked questions
                <ArrowRight className="faq-link-icon" aria-hidden={true} />
              </Link>
            </div>
            <Accordion className="home-faq-accordion">
              {HOME_FAQS.map((faq) => (
                <AccordionItem key={faq.question}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{renderText(faq.answer)}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="home-cta-section">
        <div className="container">
          <div className="home-cta">
            <BackgroundDotGrid />
            <span className="section-eyebrow">
              Your next season starts here
            </span>
            <h2 className="cta-title">
              Claim Your Spot in the
              <br />
              Walking Revolution
            </h2>
            <p className="cta-description">
              Join thousands of daily walkers leveling up their avatars, winning
              1v1 duels, and turning steps into Amazon Gift Cards for staying
              active.
            </p>
            <div className="cta-actions">
              <Link
                href={ROUTES.SIGN_UP.href}
                className={cn(
                  buttonVariants({ variant: 'default', size: 'lg' }),
                  'cta-action'
                )}
              >
                Sign Up Free
                <ArrowRight aria-hidden={true} />
              </Link>
              <Link
                href={ROUTES.RANKINGS.href}
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'cta-action'
                )}
              >
                Live Leaderboard
              </Link>
            </div>
            <ActionAppDownload className="home-cta-downloads" size={40} />
            <Image
              src={ImageValleyView}
              alt=""
              aria-hidden={true}
              className="cta-landscape"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
