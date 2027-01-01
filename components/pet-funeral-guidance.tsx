import { ProductContactLink } from '@/components/product-contact-link';
import Link from 'next/link';

const card = 'rounded-2xl bg-slate-50 p-6 text-slate-800 leading-relaxed';
const heading = 'mb-3 text-xl font-bold text-slate-950';
const action = 'inline-flex min-h-11 items-center font-semibold text-blue-900 !underline underline-offset-4';

export function FamilyFuneralGuidance({ en }: { en: boolean }) {
  return (
    <section className="container-shell grid gap-5 py-8 md:grid-cols-2" aria-label={en ? 'Assistance and family quotes' : 'Asistencia y presupuesto familiar'}>
      <div className={card}>
        <h2 className={heading}>{en ? 'I need help after a death' : 'Necesito asistencia por un fallecimiento'}</h2>
        <p>{en
          ? 'Call the assistance number in the policy before arranging the funeral. Ask the insurer which services it can organise and what documents it needs. VPI provides insurance advice and does not operate a funeral helpline.'
          : 'Llama al número de asistencia que figura en la póliza antes de encargar el sepelio. Pregunta qué servicios organiza la aseguradora y qué documentación necesita. VPI presta asesoramiento sobre seguros y no es una central de asistencia funeraria.'}</p>
      </div>
      <div className="rounded-2xl bg-indigo-50 p-6 leading-relaxed text-slate-800">
        <h2 className={heading}>{en ? 'I want a quote for my family' : 'Quiero solicitar un presupuesto para mi familia'}</h2>
        <p>{en
          ? 'Start with the number of people and the town where each funeral would take place. Check the insured amount per person, services and transport limits. Compare regular premiums with a single upfront payment and ask how costs may change.'
          : 'Compara el desglose de cada servicio con el capital asegurado. Si hay traslados, confirma los destinos y los límites. Pregunta cómo pueden cambiar los recibos de una prima periódica y qué cubre el pago inicial de una prima única.'}</p>
        <ProductContactLink className={action} href={en ? '/en/contact' : '/contacto'}>{en ? 'Request a family quote' : 'Pedir presupuesto familiar'}</ProductContactLink>
      </div>
    </section>
  );
}

export function LiabilityGuidance({ en }: { en: boolean }) {
  return (
    <section className="container-shell grid gap-5 py-8 md:grid-cols-2" aria-label={en ? 'Pet liability and vet bills' : 'Responsabilidad civil y gastos veterinarios'}>
      <div className={card}>
        <h2 className={heading}>{en ? 'If your pet injures someone' : 'Si tu mascota lesiona a alguien'}</h2>
        <p>{en
          ? 'Check the start date, any waiting period, the liability limit per claim and the excess. Ask who is covered when someone else looks after your pet.'
          : 'Si tu perro causa una caída, revisa si la póliza cubre a quien lo paseaba en ese momento, qué gastos asume la aseguradora y qué franquicia pagarías tú.'}</p>
      </div>
      <div className={card}>
        <h2 className={heading}>{en ? 'If your pet needs treatment' : 'Si tu mascota necesita tratamiento'}</h2>
        <p>{en
          ? 'Check veterinary cover separately. Ask about participating clinics, exclusions and charges. Confirm whether the policy offers reimbursement outside the network before booking.'
          : 'Comprueba por separado la red veterinaria, las tarifas y las exclusiones. Si vas a otra clínica, confirma antes si existe reembolso fuera de la red.'}</p>
        <Link className={action} href={en ? '/en/insurance/pet-insurance#veterinary-care' : '/seguros/mascotas#atencion-veterinaria'}>
          {en ? 'Check veterinary care' : 'Revisar la atención veterinaria'}
        </Link>
      </div>
    </section>
  );
}

export function EnglishPetRoutes() {
  return (
    <section className="container-shell grid gap-5 py-8 md:grid-cols-2" aria-label="What does your pet need?">
      <div id="veterinary-care" tabIndex={-1} className={card + ' scroll-mt-44'}>
        <h2 className={heading}>I need veterinary care for my dog or cat</h2>
        <p>Check which clinics are in the network, what you pay per visit and whether any out-of-network bills can be reimbursed. Confirm the start date, waiting periods and exclusions for each service.</p>
      </div>
      <div className={card}>
        <h2 className={heading}>I want cover for harm my pet may cause to others</h2>
        <p>Check who is insured, which injuries and property damage are covered, and the limit for each claim.</p>
        <Link className={action} href="/en/insurance/pet-insurance/civil-liability">Review third-party liability</Link>
      </div>
    </section>
  );
}

export function EnglishFuneralRoutes() {
  return (
    <div className="container-shell mt-5 grid items-start gap-4 md:grid-cols-2">
      <details className={card}>
        <summary className="cursor-pointer font-semibold">I need help after a death</summary>
        <p className="mt-3">Call the insurer’s assistance number shown in the policy. Before booking services, ask which arrangements the insurer can make. VPI offers insurance advice and does not operate a funeral helpline.</p>
      </details>
      <Link href="/en/insurance/funeral-insurance/families" className={card + ' font-semibold !underline underline-offset-4'}>I want a funeral insurance quote for my family</Link>
    </div>
  );
}
