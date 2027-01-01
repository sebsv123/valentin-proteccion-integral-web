import type { Metadata } from 'next';
import { corporateSocialImage } from '@/lib/social-image';

const title = 'Compromisos de atención y asesoramiento | VPI';
const description = 'Cómo te atendemos en Valentín Protección Integral, desde la explicación de tu propuesta de seguro hasta la gestión de tus consultas.';
const url = 'https://valentinproteccionintegral.com/garantias';

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [corporateSocialImage] },
  twitter: { card: 'summary_large_image', title, description, images: [corporateSocialImage] },
};

export default function GuaranteesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
