import { siteConfig } from '@/lib/site-config';

const brandId = 'https://valentinproteccionintegral.com/#organization';

export default function SchemaPersons({ locale = 'es' }: { locale?: string }) {
  const isEnglish = locale === 'en';
  const rosaId = 'https://valentinproteccionintegral.com/sobre-nosotros#rosa-valentin';
  const sebastianId = 'https://valentinproteccionintegral.com/sobre-nosotros#sebastian-valentin';
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'InsuranceAgency',
        '@id': brandId,
        name: 'Valentín Protección Integral',
        description: isEnglish
          ? 'Valentín Protección Integral is a commercial brand and project co-founded by Rosa Valentín and Sebastián Sifontes Valentín, providing customer guidance and support around insurance processes.'
          : 'Valentín Protección Integral es una marca y proyecto comercial cofundado por Rosa Valentín y Sebastián Sifontes Valentín que ofrece orientación y acompañamiento al cliente en procesos relacionados con seguros.',
        founder: [{ '@id': rosaId }, { '@id': sebastianId }],
      },
      {
        '@type': 'Person',
        '@id': rosaId,
        inLanguage: locale,
        name: 'Rosa Isabel Valentín González',
        alternateName: 'Rosa Valentín',
        jobTitle: isEnglish ? 'Co-founder of VPI and exclusive insurance agent for SegurCaixa Adeslas' : 'Cofundadora de VPI y agente exclusiva de seguros de SegurCaixa Adeslas',
        description: isEnglish ? 'Co-founder of Valentín Protección Integral and individual exclusive insurance agent for SegurCaixa Adeslas. Together with Sebastián Sifontes Valentín, she is responsible for the published insurance mediation activity.' : 'Cofundadora de Valentín Protección Integral y agente exclusiva individual de seguros de SegurCaixa Adeslas. Junto con Sebastián Sifontes Valentín, es responsable de la actividad de mediación de seguros publicada.',
        url: 'https://valentinproteccionintegral.com/sobre-nosotros',
        image: 'https://valentinproteccionintegral.com/og-image.webp',
        telephone: '+34 603 448 765',
        email: 'contacto@valentinproteccionintegral.com',
        identifier: { '@type': 'PropertyValue', propertyID: 'DGSFP', value: siteConfig.coFounders[0].dgsfpCode },
        affiliation: { '@id': brandId },
        sameAs: ['https://www.instagram.com/segurosvalentin/', 'https://wa.me/34603448765', 'https://www.linkedin.com/in/rosa-isabel-valentin-gonzalez-3a0b16141/'],
        knowsAbout: isEnglish ? ['Health insurance', 'Pet insurance', 'Dental insurance', 'Travel insurance', 'Accident insurance', 'Funeral insurance', 'Business health insurance', 'Business cybersecurity'] : ['Seguros de salud', 'Seguros para mascotas', 'Seguros dentales', 'Seguros de viaje', 'Seguros de accidentes', 'Seguros de decesos', 'Salud para empresas y autónomos', 'Ciberseguridad para empresas'],
      },
      {
        '@type': 'Person',
        '@id': sebastianId,
        inLanguage: locale,
        name: 'Sebastián Sifontes Valentín',
        alternateName: 'Sebastián Valentín',
        jobTitle: isEnglish ? 'Co-founder of VPI and exclusive insurance agent for ASISA' : 'Cofundador de VPI y agente exclusivo de seguros de ASISA',
        description: isEnglish ? 'Co-founder of Valentín Protección Integral and individual exclusive insurance agent for ASISA, with expertise in life, health and accident insurance. Together with Rosa Isabel Valentín González, he is responsible for the published insurance mediation activity.' : 'Cofundador de Valentín Protección Integral y agente exclusivo individual de seguros de ASISA, especializado en seguros de vida, salud y accidentes. Junto con Rosa Isabel Valentín González, es responsable de la actividad de mediación de seguros publicada.',
        url: 'https://valentinproteccionintegral.com/sobre-nosotros',
        identifier: { '@type': 'PropertyValue', propertyID: 'DGSFP', value: siteConfig.coFounders[1].dgsfpCode },
        affiliation: { '@id': brandId },
        sameAs: ['https://www.linkedin.com/in/sebastian-sifontes-valentin-752665187'],
        alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Universidad Complutense de Madrid', url: 'https://www.ucm.es' }, { '@type': 'CollegeOrUniversity', name: 'Freie Universität Berlin', url: 'https://www.fu-berlin.de' }],
        hasCredential: [{ '@type': 'EducationalOccupationalCredential', name: 'Doble Grado en Gestión y Administración Pública – Economía', credentialCategory: 'degree', recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Universidad Complutense de Madrid' } }, { '@type': 'EducationalOccupationalCredential', name: 'Máster en Big Data, Data Science e Inteligencia Artificial', credentialCategory: 'postgraduate', recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Universidad Complutense de Madrid' } }],
        knowsAbout: isEnglish ? ['Life insurance', 'Health insurance', 'Personal accident insurance', 'Economic data analysis'] : ['Seguros de vida', 'Seguros de salud', 'Seguros de accidentes personales', 'Economía y análisis de datos'],
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />;
}
