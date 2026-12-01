import { type ReactNode } from 'react';
import Image from 'next/image';
import { Badge } from '@healthkoins/design/components/badge';
import { ImageValleyView } from '@healthkoins/design/images';
import DataNavigation from '@/components/data/DataNavigation';
import BackgroundDotGrid from '@/components/shared/BackgroundDotGrid';
import '@/styles/data/DataLayout.css';

export default function DataLayout({
  title,
  description,
  label,
  lastUpdated,
  navigation,
  children
}: {
  title: string;
  description: string;
  label?: string;
  lastUpdated?: string;
  navigation?: readonly { id: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <div id="layout-data" className="layout-data">
      <div className="data-header">
        <BackgroundDotGrid />
        <div className="container">
          <div className="header-content">
            {label && <Badge>{label}</Badge>}
            <h1 className="header-title">{title}</h1>
            <p className="header-description">{description}</p>
          </div>
          <Image
            src={ImageValleyView}
            alt=""
            aria-hidden={true}
            className="header-image"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>
      </div>
      {children && (
        <div className="data-body container">
          {navigation ? (
            <div className="body-grid">
              <DataNavigation items={navigation} />
              <div className="body-content">{children}</div>
            </div>
          ) : (
            children
          )}
        </div>
      )}
      {lastUpdated && (
        <div className="data-footer container">
          <p className="footer-lastUpdated">Last Updated: {lastUpdated}</p>
        </div>
      )}
    </div>
  );
}
