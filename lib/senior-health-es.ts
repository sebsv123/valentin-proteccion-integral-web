import type { ProductSubpage } from './products';

export const seniorHealthEs: ProductSubpage = {
  parent: 'salud',
  slug: 'senior',
  name: 'Salud senior',
  label: 'SENIOR',
  eyebrow: 'SALUD · SENIOR',
  title: 'Seguro de salud para mayores en Madrid',
  h1: 'Seguro de salud para mayores en Madrid',
  summary: '¿Quieres contratar por primera vez o mantener tu seguro actual? La edad de contratación se aplica al alta. Para continuar en una póliza, revisa sus condiciones de permanencia y renovación.',
  heroImage: '/images/products/salud-senior.webp',
  heroAlt: 'Dos personas mayores caminando con bastones',
  bullets: [
    'Para una nueva alta, confirma los criterios de admisión y si la aseguradora pide un cuestionario de salud.',
    'Si ya tienes seguro, consulta qué se mantiene en la renovación, cómo cambia la prima y cuándo vence la póliza.',
    'Si quieres cambiar, comprueba la aceptación y la fecha de inicio de la nueva cobertura antes de cancelar la actual.',
  ],
  faqs: [
    {
      q: '¿Se puede contratar un seguro de salud a partir de los 70 años?',
      a: 'Depende del producto y de los criterios de admisión de la aseguradora. Pregunta por la edad máxima de entrada de la modalidad concreta. Que una persona pueda seguir asegurada a esa edad no implica que se admitan nuevas altas.',
    },
    {
      q: '¿Cuándo puedo usar las pruebas y la hospitalización?',
      a: 'Comprueba primero si están incluidas. Una carencia es el tiempo que debe transcurrir desde el inicio de la póliza para poder usar una prestación. Revisa las carencias de cada servicio y si necesitas autorización previa.',
    },
    {
      q: '¿Qué pasa con mis médicos si cambio de modalidad?',
      a: 'Busca al profesional por nombre, especialidad y centro en el cuadro médico vigente de la nueva modalidad. Confirma la consulta concreta antes de cambiar.',
    },
  ],
  whatsappMessage: 'Hola, me gustaría consultar las opciones de seguro de salud para personas mayores.',
  metaTitle: 'Seguro de salud para mayores en Madrid | Alta y permanencia',
  metaDescription: 'Distingue la edad de contratación de las condiciones de permanencia. Revisa el cuadro médico, los copagos y las carencias antes de elegir o cambiar de seguro.',
};
