import { notFound } from 'next/navigation';
import { MYSORE_ELECTRICAL_TENDER } from '@/data/mysoreElectricalTender';
import TenderDetailClient from './TenderDetailClient';

export function generateStaticParams() {
  return [{ slug: MYSORE_ELECTRICAL_TENDER.slug }];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function TenderDetailPage({ params }: PageProps) {
  const { slug } = await params;

  if (slug !== MYSORE_ELECTRICAL_TENDER.slug) {
    notFound();
  }

  return <TenderDetailClient tender={MYSORE_ELECTRICAL_TENDER} />;
}