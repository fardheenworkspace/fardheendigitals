import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { connectDB } from '@/lib/db';
import { Invitation } from '@/lib/models/Invitation';
import EmeraldElegance from '@/components/templates/EmeraldElegance';
import BlushRomance from '@/components/templates/BlushRomance';
import GoldenDusk from '@/components/templates/GoldenDusk';
import MidnightGlam from '@/components/templates/MidnightGlam';
import RoseGold from '@/components/templates/RoseGold';
import PartyPop from '@/components/templates/PartyPop';
import CelestialBlue from '@/components/templates/CelestialBlue';
import OliveGarden from '@/components/templates/OliveGarden';
import VelvetRoyal from '@/components/templates/VelvetRoyal';
import SunriseFest from '@/components/templates/SunriseFest';
import ArcticFrost from '@/components/templates/ArcticFrost';
import NeonNight from '@/components/templates/NeonNight';
import SaffronMahal from '@/components/templates/SaffronMahal';

interface Props {
  params: Promise<{ shareId: string }>;
  searchParams: Promise<{ print?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { shareId } = await params;
  await connectDB();
  const inv = await Invitation.findOne({ shareId, isPublished: true }).lean();
  if (!inv) return { title: 'Invitation Not Found' };

  const names = inv.person2 ? `${inv.person1} & ${inv.person2}` : inv.person1;
  return {
    title: `${names} — ${inv.category.charAt(0).toUpperCase() + inv.category.slice(1)} Invitation`,
    description: inv.customMessage || `You are invited to celebrate with ${names}`,
    openGraph: {
      images: inv.heroPhoto ? [inv.heroPhoto] : [],
    },
  };
}

export default async function InvitationPage({ params }: Props) {
  const { shareId } = await params;
  await connectDB();

  const inv = await Invitation.findOneAndUpdate(
    { shareId, isPublished: true },
    { $inc: { views: 1 } },
    { new: true }
  ).lean();

  if (!inv) notFound();

  const invitation = JSON.parse(JSON.stringify(inv));

  switch (invitation.templateId) {
    case 'blush-romance':      return <BlushRomance invitation={invitation} />;
    case 'golden-dusk':        return <GoldenDusk invitation={invitation} />;
    case 'midnight-glam':      return <MidnightGlam invitation={invitation} />;
    case 'rose-gold':          return <RoseGold invitation={invitation} />;
    case 'party-pop':          return <PartyPop invitation={invitation} />;
    case 'celestial-blue':     return <CelestialBlue invitation={invitation} />;
    case 'olive-garden':       return <OliveGarden invitation={invitation} />;
    case 'velvet-royal':       return <VelvetRoyal invitation={invitation} />;
    case 'sunrise-fest':       return <SunriseFest invitation={invitation} />;
    case 'arctic-frost':       return <ArcticFrost invitation={invitation} />;
    case 'neon-night':         return <NeonNight invitation={invitation} />;
    case 'saffron-mahal':      return <SaffronMahal invitation={invitation} />;
    default:                   return <EmeraldElegance invitation={invitation} />;
  }
}
