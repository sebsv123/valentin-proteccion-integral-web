import type { ProductCompareConfig } from './product-comparison';

type Option = [title: string, description: string];
type Row = [feature: string, first: string, second: string, third: string];

function comparison(
  intro: string,
  options: Option[],
  bullets: string[],
  columns: [string, string, string],
  rows: Row[],
  advice: Option[],
): ProductCompareConfig {
  return {
    tabs: [
      {
        id: 'modalidades',
        label: 'Cover options',
        intro,
        cards: options.map(([title, desc]) => ({ title, desc })),
        bullets,
      },
      {
        id: 'niveles',
        label: 'Compare cover',
        intro: 'These examples illustrate how plans can differ. Check the benefits, exclusions and limits in your own quote and policy documents.',
        columns,
        rows: rows.map(([label, ...values]) => ({ label, values })),
      },
      {
        id: 'consejos',
        label: 'What to check',
        advice: advice.map(([title, desc]) => ({ title, desc })),
      },
    ],
  };
}

const varies = 'Depends on plan';

export const englishComparisons: Record<string, ProductCompareConfig> = {
  dental: comparison(
    'Compare the premium and the fees you would pay your dentist for each procedure.',
    [
      ['Dental care within a health plan', 'Check the dental benefits you already have before adding separate cover.'],
      ['Standalone dental insurance', 'Compare the clinic network and treatment fees for each person you want to cover.'],
      ['Dental co-payments', 'Some plans charge a fee per visit or procedure. Ask for the current fee schedule.'],
    ],
    ['Check whether your usual clinic participates.', 'Ask which stages of a treatment plan you will pay for separately.'],
    ['Basic', 'Intermediate', 'Comprehensive'],
    [
      ['Check-ups and cleaning', 'Yes', 'Yes', 'Yes'],
      ['Fillings and root canals', 'Co-payment', 'Reduced co-payment', 'Yes'],
      ['Orthodontics', 'No', 'Discount', varies],
      ['Implants', 'No', 'Discount', 'Larger discount'],
      ['Emergency dental care', 'Yes', 'Yes', 'Yes'],
    ],
    [
      ['Included or discounted?', 'Ask which procedures are included in the premium and which cost extra.'],
      ['Treatment dates', 'Check waiting periods and any limits on visits per year.'],
      ['Family cover', 'Check which treatments are available to children and where they can be seen.'],
    ],
  ),
  mascotas: comparison(
    'Start with the bills you want help with, from a visit to the vet to a third-party claim.',
    [
      ['Veterinary care', 'Compare participating clinics, treatments and fees. Ask whether any costs are reimbursable.'],
      ['Third-party liability', 'Check the limit for injury or property damage and who is covered while looking after the animal.'],
      ['Combined plans', 'Check the terms for veterinary care and liability separately, even if they share one premium.'],
    ],
    ['Review age and breed restrictions.', 'Check whether you already have suitable liability cover.'],
    ['Veterinary care', 'Combined cover', 'Liability'],
    [
      ['Vet bills', 'Clinic fees', 'Included services', 'Check separately'],
      ['Damage to others', 'Check separately', 'Liability limit', 'Liability limit'],
      ['Optional benefits', 'Check extras', 'Review each part', 'Check extras'],
      ['When cover starts', 'Waiting periods', 'Dates per benefit', 'Effective date'],
    ],
    [
      ['Liability requirements', 'Check the current rules for your animal and location against the wording of your policy.'],
      ['Vet bills and liability', 'Compare the cost of treatment separately from the limit for damage to others.'],
      ['Optional benefits', 'Check when each extra applies and how much you would still pay.'],
    ],
  ),
  accidentes: comparison(
    'Compare who is insured, which activities are covered and what the policy pays after an accident.',
    [
      ['Individual cover', 'Choose benefit amounts with your income and financial commitments in mind.'],
      ['Family cover', 'Check the insured amount and eligible activities for each person.'],
      ['Occupational cover', 'Match the policy to the job and any requirements under a collective bargaining agreement.'],
    ],
    ['Check whether leisure activities are covered.', 'Compare the definitions of temporary and permanent disability.'],
    ['Basic', 'Intermediate', 'Extended'],
    [
      ['Accidental death', 'Yes', 'Yes', 'Yes'],
      ['Permanent disability', 'Yes', 'Yes', 'Yes'],
      ['Medical expenses', 'Limited', varies, 'Extended'],
      ['Daily hospital allowance', 'No', varies, 'Yes'],
    ],
    [
      ['Accident or life insurance?', 'Check the cause of death or disability that triggers payment under each policy.'],
      ['Business owners and freelancers', 'Review the activities you carry out and any obligations to employees.'],
      ['Round-the-clock cover', 'Confirm whether cover applies at work, while commuting and in your free time.'],
    ],
  ),
  decesos: comparison(
    'Check how the premium changes over time and which family members the policy covers.',
    [
      ['Level premium', 'Ask how changes to the insured amount or service costs could affect future payments.'],
      ['Age-related premium', 'Review how the cost changes with age and what you could pay in later years.'],
      ['Individual or family cover', 'Check the services and insured amount for each person on the policy.'],
    ],
    ['Compare local funeral costs with the insured amount.', 'Find out whom the family should call first.'],
    ['Local service', 'Transport', 'Family cover'],
    [
      ['Who is covered?', 'Named person', 'Eligible travellers', 'Named relatives'],
      ['Where?', 'Town or city', 'Destinations', 'Location per person'],
      ['Limits to check', 'Insured amount', 'Travel limits', 'Amount per person'],
      ['Services to check', 'Funeral arrangements', 'Repatriation', 'Help with paperwork'],
      ['Who to call', 'Insurer’s helpline', 'Travel assistance if included', 'Insurer’s helpline'],
    ],
    [
      ['Premium structure', 'Compare how premiums are reviewed over time as well as the first payment.'],
      ['Practical arrangements', 'Ask who handles paperwork, transport and coordination with the funeral director.'],
      ['Optional services', 'Check the destinations, limits and conditions for travel assistance and repatriation.'],
    ],
  ),
  viaje: comparison(
    'Choose a plan that covers your destination, activities and the full length of your stay.',
    [
      ['Single trip', 'Check the outward and return dates and any countries you visit along the way.'],
      ['Annual multi-trip cover', 'Check the maximum stay per trip and how the policy defines a return home.'],
      ['Study or extended stay', 'Check the full period abroad and any requirements set by your institution or consulate.'],
    ],
    ['Check the emergency assistance number before you leave.', 'Review cancellation conditions when booking.'],
    ['Single trip', 'Frequent travel', 'Specialist'],
    [
      ['Medical assistance abroad', 'Yes', 'Yes', 'Yes'],
      ['Cancellation', 'Not always', varies, varies],
      ['Medical expenses limit', 'Variable', 'Medium', 'Higher'],
      ['Baggage or trip interruption', 'Not always', varies, 'Yes'],
    ],
    [
      ['When to arrange cover', 'Check purchase deadlines before departure, especially for cancellation benefits.'],
      ['Medical expenses', 'Compare the limit with the cost of treatment at your destination.'],
      ['Studying abroad', 'Check whether separate health insurance is required for your stay.'],
    ],
  ),
};
