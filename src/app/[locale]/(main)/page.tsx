import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import KnyhyContents from '@/components/KnyhyContents';
import { pageAlternates } from '@/lib/alternates';

import type { JSX } from "react";

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: pageAlternates('/', await getLocale()) };
}

export default function Home(): JSX.Element {
  return <KnyhyContents />;
}
