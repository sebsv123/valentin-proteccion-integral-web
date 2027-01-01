import Link from 'next/link';

const checks = [
  {
    title: 'Centros y especialistas',
    copy: 'Busca una consulta que utilizarías en Madrid. Comprueba el centro, la especialidad y la dirección en el cuadro médico de cada modalidad.',
  },
  {
    title: 'Coste de las visitas',
    copy: 'Suma a la prima anual los copagos de las consultas y pruebas que prevés utilizar. Compara el mismo número de visitas en ambas propuestas.',
  },
  {
    title: 'Ingreso y cirugía',
    copy: 'Si una consulta da lugar a una operación, comprueba si el plan cubre la intervención y la estancia en el hospital. Revisa exclusiones, carencias y autorizaciones por separado.',
  },
];

export function HealthSeniorGuidance() {
  return (
    <section className="container-shell py-12" aria-labelledby="senior-plan-checks">
      <h2 className="section-title" id="senior-plan-checks">Cómo comparar dos propuestas de salud</h2>
      <ol className="mt-7 grid gap-5 lg:grid-cols-3">
        {checks.map((check, index) => (
          <li key={check.title} className="soft-card p-6">
            <h3 className="text-xl font-semibold text-[var(--blue-deep)]">{index + 1}. {check.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">{check.copy}</p>
          </li>
        ))}
      </ol>
      <div className="mt-7 max-w-3xl space-y-4 text-lg leading-relaxed">
        <p>
          Si la aseguradora te presenta un cuestionario de salud, responde a las preguntas por el canal que te indique. Evita enviar informes médicos por WhatsApp.
          {' '}Consulta el <a className="underline" href="https://www.boe.es/buscar/act.php?id=BOE-A-1980-22501#adiez">artículo 10 de la Ley de Contrato de Seguro</a>.
        </p>
        <p>
          ¿Tu prioridad es organizar el funeral? Revisa el <Link className="underline" href="/seguros/decesos">seguro de decesos</Link>.
          {' '}Si tienes varias necesidades, consulta la <Link className="underline" href="/para/seniors">orientación sobre seguros para mayores</Link>.
        </p>
      </div>
    </section>
  );
}
