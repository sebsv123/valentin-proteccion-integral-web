export const agencyId = 'https://valentinproteccionintegral.com/#organization';

export function localInsuranceService(city: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    provider: { '@id': agencyId },
    name: `Orientación sobre seguros en ${city}`,
    areaServed: { '@type': 'City', name: city },
  };
}
