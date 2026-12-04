import {profile} from '@/data/portfolio';

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost && `https://${vercelHost}`);

export const siteUrl = configuredUrl ? new URL(configuredUrl).origin : undefined;

export const socialImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: `${profile.name}, Software Engineer in Backend and Applied AI`,
  type: 'image/png',
};

export function pageMetadata({title, description, path}) {
  const url = siteUrl && new URL(path, siteUrl).href;

  return {
    title,
    description,
    ...(url && {alternates: {canonical: url}}),
    openGraph: {
      type: 'website',
      siteName: profile.name,
      title,
      description,
      images: [socialImage],
      ...(url && {url}),
    },
    twitter: {card: 'summary_large_image', title, description, images: [socialImage]},
  };
}
