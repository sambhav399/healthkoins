import Link from 'next/link';
import { Config } from '@healthkoins/config';
import { DataFAQ } from '@healthkoins/config/DataFAQ';
import { buttonVariants } from '@healthkoins/design/components/button';
import {
  ArrowRight,
  ArrowUpRight,
  Bug,
  Clock,
  Handshake,
  Languages,
  Lightbulb,
  Mail,
  ShieldCheck
} from '@healthkoins/design/icons';
import DataLayout from '@/components/data/DataLayout';
import ROUTES from '@/constants/ROUTES';
import { toSectionId } from '@/utils/toSectionId';
import '@/styles/pages/Contact.css';

const POPULAR_QUESTIONS = DataFAQ.data
  .flatMap((group) =>
    group.data.slice(0, 1).map((faq) => ({
      question: faq.question,
      href: `${ROUTES.FAQ.href}#${toSectionId(group.title)}`
    }))
  )
  .slice(0, 4);

const contactOptions = [
  {
    title: 'Email Us',
    description:
      'For general inquiries, account support, or feedback, send us an email. We typically respond within 24–48 hours.',
    href: `mailto:${Config.email}`,
    action: 'Send an Email',
    icon: Mail
  },
  {
    title: 'Report a Bug',
    description:
      'Found something that does not work right? Please email us with a description of the issue, your device model, and OS version. Screenshots help us fix things faster.',
    href: `mailto:${Config.email}?subject=Bug%20Report`,
    action: 'Submit Bug Report',
    icon: Bug
  },
  {
    title: 'Partnerships',
    description:
      'Interested in partnering with HealthKoins? We are open to collaborations with fitness brands, health organizations, corporate wellness programs, and content creators.',
    href: `mailto:${Config.email}?subject=Partnership%20Inquiry`,
    action: 'Discuss Partnership',
    icon: Handshake
  },
  {
    title: 'Feature Requests',
    description:
      'Have an idea that would make HealthKoins better? We actively listen to our community and prioritize features based on user feedback.',
    href: `mailto:${Config.email}?subject=Feature%20Request`,
    action: 'Suggest a Feature',
    icon: Lightbulb
  }
];

const expectations = [
  {
    title: 'Response Time',
    text: 'We aim to respond to all emails within 24–48 hours on business days.',
    icon: Clock
  },
  {
    title: 'Privacy',
    text: 'We will never ask for your password via email. All account-related requests are verified through our secure systems.',
    icon: ShieldCheck
  },
  {
    title: 'Language',
    text: 'Our support team communicates in English and Hindi.',
    icon: Languages
  }
];

export const metadata = {
  title: ROUTES.CONTACT.title,
  description: ROUTES.CONTACT.description
};

export default function Contact() {
  return (
    <DataLayout
      title={ROUTES.CONTACT.pageTitle}
      description={ROUTES.CONTACT.pageDescription}
      label={ROUTES.CONTACT.badge}
      lastUpdated="May 10, 2026"
    >
      <div id="page-contact" className="contact-page">
        <section className="contact-section">
          <ul className="contact-grid">
            {contactOptions.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.title} className="contact-card">
                  <span className="card-icon">
                    <Icon aria-hidden={true} />
                  </span>
                  <h2 className="card-title">{item.title}</h2>
                  <p className="card-description">{item.description}</p>
                  <Link
                    href={item.href}
                    className={buttonVariants({ variant: 'default' })}
                  >
                    {item.action}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="contact-section help-section">
          <div className="help-copy">
            <p className="cta-label">Looking for a quick answer?</p>
            <h2 className="section-title">Browse our help center</h2>
            <p className="section-description">
              Many common questions are already answered in our comprehensive
              FAQ page, covering account setup, coin earning, rewards, health
              data privacy, and more.
            </p>
            <Link
              href={ROUTES.FAQ.href}
              className={buttonVariants({ variant: 'default' })}
            >
              Visit FAQs
            </Link>
          </div>
          <ul className="help-questions" aria-label="Popular questions">
            {POPULAR_QUESTIONS.map((item) => (
              <li key={item.question}>
                <Link href={item.href} className="question-link">
                  <span>{item.question}</span>
                  <ArrowRight aria-hidden={true} />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="contact-section social-section">
          <div className="social-copy">
            <h2 className="section-title">Follow us</h2>
            <p className="section-description">
              Stay updated with the latest features, challenges, and community
              highlights by following us on social media.
            </p>
          </div>
          <ul className="social-links">
            {Config.socialLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  {item.label}
                  <ArrowUpRight aria-hidden={true} />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="contact-section expect-section">
          <h2 className="section-title">What to expect</h2>
          <ul className="expect-list">
            {expectations.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.title} className="expect-item">
                  <span className="card-icon">
                    <Icon aria-hidden={true} />
                  </span>
                  <h3 className="expect-title">{item.title}</h3>
                  <p className="expect-text">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </DataLayout>
  );
}
