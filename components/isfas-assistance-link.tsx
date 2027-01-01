import Link from 'next/link';
import { isfasGuide } from '@/lib/mutualistas/isfas';

export function IsfasAssistanceLink() {
  return (
    <aside className="mt-8 rounded-2xl border border-sky-200 bg-sky-50 p-5 text-left text-slate-900">
      <h2 className="font-heading text-xl font-bold">¿Eres mutualista de ISFAS?</h2>
      <p className="mt-2 text-base leading-relaxed">
        Si ya tienes asistencia sanitaria, consulta los canales de tu entidad y del ISFAS.
        Esta guía de VPI orienta sobre el uso de tu cobertura actual.
      </p>
      <Link
        className="mt-2 inline-flex min-h-11 items-center font-semibold text-sky-900 !underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
        href={isfasGuide.path}
      >
        Localizar mi cuadro médico y los canales de asistencia de ISFAS
      </Link>
    </aside>
  );
}
