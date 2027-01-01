import { englishProductLabels } from './product-labels';
import type { Product, ProductSubpage } from './products';

type EnglishProduct = Omit<Product, 'slug' | 'heroImage' | 'cardImage' | 'related' | 'customAdvisor'>;
type EnglishSubpage = Omit<ProductSubpage, 'parent' | 'slug' | 'heroImage' | 'advisorBadgeImage'>;

export const englishProducts: Record<string, EnglishProduct> = {
  salud: {
    name: "Health insurance",
    label: englishProductLabels.salud,
    eyebrow: "HEALTH INSURANCE · MADRID",
    heroTitle: "Health insurance in Madrid",
    heroCopy: "Compare provider networks, co-payments and hospital cover. Check when you can use each service and whether the plan covers care outside the network.",
    heroAlt: "Doctor talking to a patient during a consultation",
    cardAlt: "Doctor talking to a patient during a consultation",
    summary: "General medicine, specialists, emergency care, tests and hospitalisation according to the plan.",
    highlights: [
      "Basic outpatient plans may cover specialist appointments and tests. Check whether surgery and hospital stays are included.",
      "If you need cover for a visa, check the certificate and any repatriation requirements before applying.",
      "For family or senior cover, check eligibility and access to the doctors you want to see."
    ],
    benefits: [
      "Compare cover alongside price.",
      "Understand co-payments, hospital cover and reimbursement.",
      "Get support before and after taking out a policy."
    ],
    whatIncludes: [
      "GP and specialist appointments.",
      "Emergency care and tests, depending on the plan.",
      "Hospital stays under more comprehensive plans.",
      "Reimbursement or international assistance on selected policies."
    ],
    whatVaries: [
      "Co-payments.",
      "Hospital cover.",
      "Reimbursement limits.",
      "Choice of providers outside the network.",
      "Cover outside Spain."
    ],
    whatReview: [
      "Are hospital stays covered?",
      "When do you pay a fee per visit?",
      "Do you need access to doctors outside the network?",
      "Will you need cover abroad?"
    ],
    cases: [
      "COMPREHENSIVE",
      "FAMILIES",
      "SELF-EMPLOYED",
      "SENIORS",
      "REIMBURSEMENT",
      "WITH CO-PAYMENTS",
      "WITHOUT CO-PAYMENTS"
    ],
    faqs: [
      {
        q: "What should I check before buying health insurance?",
        a: "Review the network, co-payments, hospital cover, waiting periods and rules for using each service. Premiums depend on the insurer, age and cover you choose."
      },
      {
        q: "Which plan would suit me?",
        a: "For regular visits, compare the total cost including co-payments. If you want to see doctors outside the network, check reimbursement rates and limits."
      },
      {
        q: "What should I check before switching insurers?",
        a: "Confirm acceptance, the start date, any health questionnaire, exclusions and waiting periods. Check whether previous cover counts and when you must give notice on your current policy."
      },
      {
        q: "Is private insurance useful if I have access to public healthcare?",
        a: "Consider which private specialists, tests and emergency services you would actually use. Check that they are available nearby under the plan."
      }
    ],
    disclaimer: "Check the policy terms for co-payments, hospital cover, reimbursement and geographical limits.",
    whatsappMessage: "Hello, I would like some advice about health insurance.",
    metaTitle: "Health insurance: how to choose cover, copayments and plan type | VPI",
    metaDescription: "Compare provider networks, co-payments and hospital cover. Check when you can use each service and whether the plan covers care outside the network.",
    h1: "Health insurance in Madrid"
  },
  mascotas: {
    name: "Pet insurance",
    label: englishProductLabels.mascotas,
    eyebrow: "PET INSURANCE · MADRID",
    heroTitle: "Pet insurance for veterinary care and third-party liability",
    heroCopy: "Compare veterinary services and third-party liability for dogs and cats. Check exclusions, optional benefits and the maximum amount the insurer will pay.",
    heroAlt: "Dog and cat on a sofa",
    cardAlt: "Dog and cat on a sofa",
    summary: "Compare veterinary care and third-party liability for dogs and cats.",
    highlights: [
      "Check which vets you can visit and how much you pay for treatment.",
      "Confirm which animals and handlers the liability policy covers.",
      "Review exclusions, limits and optional benefits before choosing a plan."
    ],
    benefits: [
      "Choose between veterinary care, liability or both.",
      "Clear explanation of limits and optional benefits.",
      "Support for dogs and cats."
    ],
    whatIncludes: [
      "Veterinary assistance according to the plan.",
      "Civil liability in selected options.",
      "Complementary services and optional benefits."
    ],
    whatVaries: [
      "Whether liability is core or optional.",
      "Veterinary assistance and limits.",
      "Optional extras and legal requirements."
    ],
    whatReview: [
      "Your priority: veterinary care or liability.",
      "The liability limit you need.",
      "Optional services that are genuinely useful."
    ],
    cases: [
      "DOGS",
      "CATS",
      "VETERINARY CARE",
      "CIVIL LIABILITY"
    ],
    faqs: [
      {
        q: "Is liability insurance compulsory for dogs in Spain?",
        a: "Article 30.3 of Law 7/2023 provides for third-party liability insurance throughout the dog’s life, including cover for people responsible for the dog. Check the implementing rules on minimum cover and any regional or local requirements that apply."
      },
      {
        q: "How much does pet insurance cost?",
        a: "The quote can depend on age, breed, the services included and the liability limit. Compare policies on the same basis."
      },
      {
        q: "Does third-party liability cover my pet’s vet bills?",
        a: "Liability cover deals with injury or damage your pet causes to others. Check veterinary cover separately for your own pet’s treatment."
      },
      {
        q: "Are chronic or pre-existing conditions covered?",
        a: "Check the exclusions and any waiting periods. Ask the insurer to confirm how the policy treats an existing condition before arranging cover."
      }
    ],
    disclaimer: "Cover, limits, exclusions and conditions depend on the selected plan and contractual documentation.",
    whatsappMessage: "Hello, I would like some advice about pet insurance.",
    metaTitle: "Pet insurance in Madrid | Valentín Protección Integral",
    metaDescription: "Compare veterinary services and third-party liability for dogs and cats. Check exclusions, optional benefits and the maximum amount the insurer will pay.",
    h1: "Pet insurance for veterinary care and third-party liability"
  },
  dental: {
    name: "Dental insurance",
    label: englishProductLabels.dental,
    eyebrow: "DENTAL INSURANCE · MADRID",
    heroTitle: "Dental insurance for routine care and specialist treatment",
    heroCopy: "Check which dental procedures are included, which come at a reduced fee and where you can get treatment in Madrid.",
    heroAlt: "Dentist discussing treatment with a patient",
    cardAlt: "Dentist discussing treatment with a patient",
    summary: "Dental care, emergencies, specialist services and included or discounted treatments explained clearly.",
    highlights: [
      "Check how often routine visits and cleanings are included.",
      "Ask for a breakdown of the fees you would pay at the clinic.",
      "Compare individual, family and workplace dental plans."
    ],
    benefits: [
      "Clear distinction between included services and discounts.",
      "Options for individuals, families and SMEs.",
      "Guidance before arranging cover."
    ],
    whatIncludes: [
      "Access to dental specialities according to the plan.",
      "Included services where documented.",
      "Preferential rates for treatments."
    ],
    whatVaries: [
      "Included treatments and rates.",
      "Individual, family or SME arrangements.",
      "Conditions for children and groups."
    ],
    whatReview: [
      "What is included and what is discounted.",
      "Treatment rates and waiting periods.",
      "The right arrangement for your family or business."
    ],
    cases: [
      "FAMILIES",
      "INDIVIDUALS",
      "SMES"
    ],
    faqs: [
      {
        q: "Are dental implants covered?",
        a: "A plan may include part of the treatment or offer a reduced fee. Ask the clinic to itemise each stage and confirm what you would pay."
      },
      {
        q: "How much does dental insurance cost in Madrid?",
        a: "Compare the premium for one person or a family with the fees you would pay for the treatment you expect to need."
      },
      {
        q: "Can I choose my dentist?",
        a: "Check whether your chosen clinic belongs to the plan’s network and offers the specific treatment you need."
      },
      {
        q: "Can I use the plan straight away?",
        a: "Waiting periods can vary by procedure. Check the start date for routine treatment and the arrangements for dental emergencies."
      }
    ],
    disclaimer: "Cover, limits, exclusions and conditions depend on the selected plan and contractual documentation.",
    whatsappMessage: "Hello, I would like some advice about dental insurance.",
    metaTitle: "Dental insurance in Madrid | Valentín Protección Integral",
    metaDescription: "Check which dental procedures are included, which come at a reduced fee and where you can get treatment in Madrid.",
    h1: "Dental insurance for routine care and specialist treatment"
  },
  accidentes: {
    name: "Accident insurance",
    label: englishProductLabels.accidentes,
    eyebrow: "ACCIDENT INSURANCE · MADRID",
    heroTitle: "Accident insurance for individuals and businesses",
    heroCopy: "Check which accidents qualify for a payout, how much the policy pays and whether it covers work, leisure or both.",
    heroAlt: "Insurance adviser and client reviewing documents",
    cardAlt: "Insurance adviser and client reviewing documents",
    summary: "Accidental death, permanent disability and hospitalisation cover, explained clearly before you decide.",
    highlights: [
      "Check the application requirements, including any medical questionnaire.",
      "Match the insured amount to your occupation and responsibilities.",
      "For employees, check the applicable collective bargaining agreement."
    ],
    benefits: [
      "Protection for personal and professional life.",
      "Help choosing the insured amount and benefits.",
      "Support before and after arranging the policy."
    ],
    whatIncludes: [
      "Accidental death and permanent disability, according to the plan.",
      "Hospitalisation benefits where included.",
      "Options for professional and self-employed needs."
    ],
    whatVaries: [
      "Insured capital and benefit limits.",
      "Temporary disability benefits.",
      "Requirements under collective bargaining agreements."
    ],
    whatReview: [
      "Your activity and financial responsibilities.",
      "The capital your family or business would need.",
      "Whether you need personal cover, occupational cover or benefits required under a collective agreement."
    ],
    cases: [
      "INDIVIDUALS",
      "SELF-EMPLOYED",
      "SMES",
      "COLLECTIVE AGREEMENTS"
    ],
    faqs: [
      {
        q: "How does accident insurance differ from health insurance?",
        a: "Health insurance provides access to medical care. Accident insurance can pay a benefit if an accident meets the policy definition and causes a covered injury or loss."
      },
      {
        q: "What can accident insurance cover?",
        a: "Depending on the plan, benefits may include a payment for accidental death or permanent disability, a daily hospital allowance or eligible medical expenses."
      },
      {
        q: "Is accident insurance useful if I am self-employed?",
        a: "Check whether your work is covered and whether a temporary inability to work qualifies for a payment. A lump sum for permanent disability may leave a gap in your income during recovery."
      },
      {
        q: "What affects the premium?",
        a: "Your occupation, the activities covered, the insured amounts and any additional benefits can affect the quote."
      }
    ],
    disclaimer: "Cover, limits, exclusions and conditions depend on the selected plan and contractual documentation.",
    whatsappMessage: "Hello, I would like some advice about accident insurance.",
    metaTitle: "Accident insurance in Madrid | Valentín Protección Integral",
    metaDescription: "Check which accidents qualify for a payout, how much the policy pays and whether it covers work, leisure or both.",
    h1: "Accident insurance for individuals and businesses"
  },
  viaje: {
    name: "Travel insurance",
    label: englishProductLabels.viaje,
    eyebrow: "TRAVEL INSURANCE · MADRID",
    heroTitle: "Travel insurance for holidays, study and frequent trips",
    heroCopy: "Compare medical limits, cancellation and baggage cover for your destination. Check the maximum trip length for single-trip and annual policies.",
    heroAlt: "Traveller with a rucksack overlooking a hillside village",
    cardAlt: "Traveller with a rucksack overlooking a hillside village",
    summary: "Medical assistance, cancellation, baggage and different options according to the type of trip.",
    highlights: [
      "Check the medical expenses limit for your destination.",
      "Check when you need to buy cancellation cover and which reasons qualify.",
      "With annual cover, check the maximum length of each trip."
    ],
    benefits: [
      "Clearer comparison of limits and destinations.",
      "Guidance on cancellation where relevant.",
      "Choose according to how you actually travel."
    ],
    whatIncludes: [
      "Emergency medical assistance abroad according to the plan.",
      "Medical repatriation or the return of remains, where covered.",
      "Baggage and cancellation cover according to conditions."
    ],
    whatVaries: [
      "Medical assistance limits and territory.",
      "Cancellation and pre-existing conditions.",
      "Maximum trip duration and annual options."
    ],
    whatReview: [
      "Destination and medical limit.",
      "One-off or multi-trip use.",
      "Leisure, work, study or long stay."
    ],
    cases: [
      "SHORT TRIPS",
      "STUDIES",
      "MULTI-TRIP"
    ],
    faqs: [
      {
        q: "What can travel insurance cover?",
        a: "Depending on the policy, cover may include emergency medical help, repatriation, baggage, delays, cancellation and third-party liability. Check the limits and exclusions for each benefit."
      },
      {
        q: "Do I need travel insurance if I have a European Health Insurance Card?",
        a: "The EHIC gives access to medically necessary state healthcare during a temporary stay in participating countries, on local terms. It does not cover private treatment or repatriation."
      },
      {
        q: "How much does travel insurance cost?",
        a: "The destination, duration and benefits affect the price. If you travel regularly, compare separate policies with annual multi-trip cover."
      },
      {
        q: "Are pre-existing medical conditions covered?",
        a: "Some policies exclude or limit cover for existing conditions. Check the policy wording and confirm any requirements with the insurer before travelling."
      }
    ],
    disclaimer: "Cover, limits, exclusions and conditions depend on the selected plan and contractual documentation.",
    incentive: "Travelling soon? We can review options for your destination and dates.",
    whatsappMessage: "Hello, I would like some advice about travel insurance.",
    metaTitle: "Travel insurance in Madrid | Valentín Protección Integral",
    metaDescription: "Compare medical limits, cancellation and baggage cover for your destination. Check the maximum trip length for single-trip and annual policies.",
    h1: "Travel insurance for holidays, study and frequent trips"
  },
  decesos: {
    name: "Funeral insurance",
    label: englishProductLabels.decesos,
    eyebrow: "FUNERAL INSURANCE · MADRID",
    heroTitle: "Funeral insurance and support for your family",
    heroCopy: "Review funeral services, the insured amount and who handles the paperwork. Check whether the policy includes transport or repatriation.",
    heroAlt: "Insurance adviser and client reviewing documents",
    cardAlt: "Insurance adviser and client reviewing documents",
    summary: "Funeral service, family assistance, administrative arrangements and additional cover adapted to each family.",
    highlights: [
      "Compare the insured amount with local funeral costs.",
      "Check which arrangements the insurer will coordinate for your family.",
      "Ask whether transport or repatriation is included and which destinations qualify."
    ],
    benefits: [
      "Can reduce the arrangements your family has to make.",
      "Helps plan funeral costs in advance.",
      "Personal guidance through a sensitive decision."
    ],
    whatIncludes: [
      "Funeral service according to the chosen plan.",
      "Administrative documentation and arrangements.",
      "National and international transfer options where included."
    ],
    whatVaries: [
      "Insured amount and services included.",
      "Additional family services.",
      "Travel assistance and legal guidance."
    ],
    whatReview: [
      "Individual or family protection.",
      "Basic service or wider options.",
      "Additional services relevant to your situation."
    ],
    cases: [
      "INDIVIDUALS",
      "FAMILIES",
      "SENIORS"
    ],
    faqs: [
      {
        q: "How does funeral insurance differ from arranging a funeral directly?",
        a: "With insurance, you agree in advance which services the policy covers and up to what amount. When arranging a funeral directly, the family chooses and pays for the services at the time."
      },
      {
        q: "Can one policy cover my family?",
        a: "Some plans allow several relatives on one policy. Check who can join, the insured amount for each person and how the premium is calculated."
      },
      {
        q: "Is there an age limit for taking out funeral insurance?",
        a: "Entry ages depend on the insurer and the plan. Ask which payment options are available and how premiums may change over time."
      },
      {
        q: "Which funeral services are included?",
        a: "Check the funeral director’s services, viewing room, coffin, burial or cremation and paperwork. Transport, flowers, notices and travel assistance depend on the policy."
      }
    ],
    disclaimer: "Cover, limits, exclusions and conditions depend on the selected plan and contractual documentation.",
    whatsappMessage: "Hello, I would like some advice about funeral insurance.",
    metaTitle: "Funeral insurance in Madrid | Valentín Protección Integral",
    metaDescription: "Review funeral services, the insured amount and who handles the paperwork. Check whether the policy includes transport or repatriation.",
    h1: "Funeral insurance and support for your family"
  }
};

export const englishSubpages: Record<string, EnglishSubpage> = {
  "salud-completa": {
    name: "Comprehensive health insurance",
    label: "COMPREHENSIVE",
    eyebrow: "HEALTH INSURANCE · COMPREHENSIVE",
    title: "Health insurance with hospital cover: what to check",
    summary: "A plan with hospital cover may add hospital admission and surgery to outpatient care. That can matter if you want a consultation or diagnosis to continue within private healthcare when it leads to an operation or admission. It does not mean every hospital, treatment or service is available without conditions: check the medical network, waiting periods, authorisations, underwriting and exclusions in the specific policy.",
    heroAlt: "Doctor talking to a patient during a consultation",
    bullets: [
      "Check whether hospitalisation and surgery form part of the plan and under which conditions.",
      "Specialists, emergency care and diagnostic tests depend on the product documentation.",
      "Advanced tests and second opinions may vary by plan."
    ],
    faqs: [
      {
        q: "What is the difference between outpatient cover and cover with hospitalisation?",
        a: "Outpatient cover may focus on consultations, specialists and tests. A plan with hospital cover may add admission and surgery, but the exact scope depends on the insurer, product and policy."
      },
      {
        q: "Can hospital cover have a waiting period?",
        a: "A hospital benefit may be subject to a waiting period depending on the insurer, product and policy. Check the general and specific terms before arranging cover."
      },
      {
        q: "Can an admission or surgery require authorisation?",
        a: "It may require prior authorisation depending on the insurer and policy. An appointment or medical indication is not by itself an authorisation."
      },
      {
        q: "Can I use any hospital?",
        a: "Not necessarily. Check the current medical directory and plan terms; if provider freedom matters, also review the reimbursement mechanism."
      }
    ],
    whatsappMessage: "Hello, I would like to review whether I need hospital cover in my health insurance.",
    metaTitle: "Health insurance with hospital cover in Madrid | VPI",
    metaDescription: "Review what changes when hospitalisation and surgery are added to outpatient care, and what to check in the specific policy before choosing.",
    h1: "Health Insurance with Hospital Cover in Madrid"
  },
  "salud-familias": {
    name: "Family health insurance",
    label: "FAMILIES",
    eyebrow: "HEALTH INSURANCE · FAMILIES",
    title: "What changes when several people use the health insurance?",
    summary: "When several people share a policy, the decision depends on how each person expects to use it, not only on the number of people covered. Children may need paediatric follow-up more often while other household members use care less frequently. Review co-payments, the medical network, paediatric access, hospitalisation and policy conditions together. When several family members are insured under the same policy, some products may apply discounts or specific pricing conditions depending on the number of people covered. For that reason, it is useful to assess the household cost as a whole rather than comparing each person’s premium in isolation.",
    heroAlt: "Family walking along a path",
    bullets: [
      "Review expected use for each adult and child, including repeated consultations, specialists and tests.",
      "Check the paediatrician, children’s specialities and hospital that matter to you in the product’s current network.",
      "Hospitalisation, emergency care, waiting periods, authorisations and price depend on the product and policy."
    ],
    faqs: [
      {
        q: "Co-payment or no co-payment when several people are covered?",
        a: "It depends on each person’s expected use. Several recurring users can create a different pattern from one occasional user, so review the product premium and usage charges."
      },
      {
        q: "Is paediatric care always included?",
        a: "Not necessarily. Check how paediatric care is provided, which specialities are available and which network applies to the product."
      },
      {
        q: "What should I check if I want a specific paediatrician?",
        a: "Check that the paediatrician appears in the product’s current directory and review any waiting periods and authorisations that may apply to the service."
      },
      {
        q: "Do hospitalisation and emergency care work the same way in every family policy?",
        a: "No. They depend on the plan, product and policy. Check the hospitals, emergency channels and conditions that apply to each person."
      },
      {
        q: "Do pregnancy or a newborn work the same way as covering a child?",
        a: "Not necessarily. Pregnancy, delivery and adding a newborn may have their own conditions and timing; check the product documentation."
      }
    ],
    whatsappMessage: "Hello, I would like to review which option fits my family.",
    metaTitle: "Family health cover, co-payments and paediatric care | VPI",
    metaDescription: "Guidance to review several people’s expected use, co-payments, paediatric care, the medical network and family health policy conditions.",
    h1: "Family Health Insurance: use, co-payments and paediatric care"
  },
  "salud-senior": {
    name: "Senior health insurance",
    label: "SENIOR",
    eyebrow: "HEALTH INSURANCE · SENIOR",
    title: "Senior health insurance: age and conditions to check",
    summary: "For older applicants, check entry age, acceptance, the health questionnaire, waiting periods, co-payments and available cover. Conditions vary by insurer and product.",
    heroAlt: "Two older walkers with trekking poles",
    bullets: [
      "Entry age and continued eligibility depend on the product.",
      "The insurer may request a health questionnaire and apply its acceptance criteria.",
      "Hospitalisation, surgery, specialists and travel assistance depend on the plan."
    ],
    faqs: [
      {
        q: "Is there one age limit for every product?",
        a: "There is no single age limit for every product. Check the entry and continued-eligibility rules for the product you are reviewing."
      },
      {
        q: "What support services may be included?",
        a: "Some plans offer guidance or support services; check what the policy includes and who provides each service."
      }
    ],
    whatsappMessage: "Hello, I would like guidance about senior health insurance.",
    metaTitle: "Senior health insurance in Madrid: age and conditions | VPI",
    metaDescription: "Review entry age, acceptance, health questionnaires, waiting periods and cover for senior health insurance.",
    h1: "Senior Health Insurance in Madrid: age and conditions"
  },
  "salud-extranjeros": {
    name: "Health insurance for visas and residence",
    label: "VISAS AND RESIDENCE",
    eyebrow: "HEALTH INSURANCE · SPAIN",
    title: "Health insurance for visa and residence applications in Spain",
    summary: "Check the certificate you need and whether the plan meets the requirements for your application.",
    heroAlt: "Two people on a seaside terrace",
    bullets: [
      "Review the insurance requirements for your visa or residence permit.",
      "Some plans have no co-payments or waiting periods. Check the terms for your application.",
      "Confirm whether repatriation is included and which limits apply.",
      "Speak to Sebastián, VPI co-founder and exclusive insurance agent.",
      "Check how the insurer issues the certificate for your application."
    ],
    faqs: [
      {
        q: "Can I use this policy for paperwork involving a NIE or TIE?",
        a: "We can review the plan and the required documents with you. The relevant authority or consulate decides whether to accept them."
      },
      {
        q: "Can I apply with a passport?",
        a: "If you do not yet have a NIE, some plans allow you to apply with your passport number. Check the insurer’s requirements."
      }
    ],
    whatsappMessage: "Hello, I would like advice about health insurance for a Spanish visa or residence permit.",
    metaTitle: "Health insurance for visas and residence in Spain | VPI",
    metaDescription: "Check certificate requirements, co-payments, waiting periods and repatriation when arranging health insurance for a Spanish visa or residence permit.",
    h1: "Health insurance for visa and residence applications in Spain"
  },
  "salud-reembolso": {
    name: "Reimbursement health insurance",
    label: "REIMBURSEMENT",
    eyebrow: "HEALTH INSURANCE · FREE CHOICE",
    title: "Reimbursement health insurance: freedom outside the network",
    summary: "A reimbursement plan may allow you to use eligible providers outside the medical network and request the reimbursement stated in the policy. In many cases you may need to pay first. That does not mean you always recover 100%: check the percentage, limits, eligible providers and services, geographic scope and required documents. The insurer and policy determine the outcome.",
    heroAlt: "Doctor talking to a patient during a consultation",
    bullets: [
      "It may allow you to use eligible providers outside the medical network, depending on the product.",
      "The percentage, limits and reimbursable services must be checked in the policy documents.",
      "The request may require invoices, proof of payment and other documents according to the insurer."
    ],
    faqs: [
      {
        q: "Can I use any doctor?",
        a: "Not necessarily. The provider and service must be eligible under the policy; also check the percentage, limits and geographic scope."
      },
      {
        q: "Do I have to pay first?",
        a: "You may need to pay for the care first and then request reimbursement under the policy procedure. The process and timing depend on the product."
      },
      {
        q: "Will I always be reimbursed 100%?",
        a: "Not necessarily. The applicable percentage and annual, per-service or other contractual limits determine what may be reimbursed."
      },
      {
        q: "What documents might I need?",
        a: "The insurer may request an invoice, proof of payment, report, prescription or other documents. Check the product requirements."
      },
      {
        q: "Are network cover and reimbursement the same?",
        a: "No. Network cover uses contracted providers; reimbursement may allow eligible outside-network providers under the policy terms."
      }
    ],
    whatsappMessage: "Hello, I would like to check how reimbursement works for a doctor outside the network.",
    metaTitle: "Reimbursement health insurance in Madrid | VPI",
    metaDescription: "Review how reimbursement cover works: providers outside the network, percentages, limits and documents according to the policy.",
    h1: "Reimbursement Health Insurance in Madrid"
  },
  "mascotas-responsabilidad-civil": {
    name: "Pet insurance with civil liability",
    label: "CIVIL LIABILITY",
    eyebrow: "PET INSURANCE · CIVIL LIABILITY",
    title: "Pet liability insurance for injury or damage to others",
    summary: "Understand when civil liability is the core of the product and when it is combined with veterinary services.",
    heroAlt: "Dog and cat on a sofa",
    bullets: [
      "Useful when protection against third-party damage is the priority.",
      "Veterinary assistance may be included or offered as an additional service.",
      "We explain limits and optional benefits clearly."
    ],
    faqs: [
      {
        q: "Is civil liability always the same?",
        a: "No. Check the liability limit, exclusions and who is covered when looking after your pet."
      }
    ],
    whatsappMessage: "Hello, I would like guidance about pet insurance with civil liability.",
    metaTitle: "Pet Civil Liability Insurance in Madrid",
    metaDescription: "Compare pet insurance options with civil liability and understand the applicable limits and conditions.",
    h1: "Pet Civil Liability Insurance in Madrid"
  },
  "dental-familias": {
    name: "Dental insurance for families",
    label: "FAMILIES",
    eyebrow: "DENTAL INSURANCE · FAMILIES",
    title: "Family dental insurance for check-ups and treatment",
    summary: "A practical way to compare what each family plan includes before arranging cover.",
    heroAlt: "Dentist examining a patient in a dental chair",
    bullets: [
      "Review included services and emergency care.",
      "Understand the difference between occasional use and regular care.",
      "Clear guidance before deciding."
    ],
    faqs: [
      {
        q: "Is family dental insurance suitable for regular use?",
        a: "Check how many visits are included each year, the fees for additional treatment and whether your family dentist is in the network."
      }
    ],
    whatsappMessage: "Hello, I would like guidance about family dental insurance.",
    metaTitle: "Family Dental Insurance in Madrid",
    metaDescription: "Compare family dental insurance with check-ups, cleanings and treatments according to each plan.",
    h1: "Family Dental Insurance in Madrid"
  },
  "accidentes-pyme-autonomos": {
    name: "Accident insurance for businesses and self-employed professionals",
    label: "BUSINESS",
    eyebrow: "ACCIDENT INSURANCE · BUSINESS",
    title: "Accident protection for the people who keep your business moving",
    summary: "Accident insurance for self-employed professionals and employees, with cover shaped by the activity and applicable agreements.",
    heroAlt: "Insurance adviser and client reviewing documents",
    bullets: [
      "Review the obligations arising from collective agreements.",
      "Check the benefits payable for disability or death following an accident.",
      "Ask your tax adviser how premiums are treated in your circumstances."
    ],
    faqs: [
      {
        q: "Is it mandatory for my business?",
        a: "Some collective agreements require accident insurance for employees. The applicable agreement and policy conditions should be checked."
      }
    ],
    whatsappMessage: "Hello, I would like information about accident insurance for my business.",
    metaTitle: "Business Accident Insurance in Madrid | Self-Employed",
    metaDescription: "Compare accident insurance for self-employed professionals and SMEs in Madrid, with guidance on applicable requirements.",
    h1: "Accident Insurance for Businesses and Self-Employed Professionals"
  },
  "decesos-familias": {
    name: "Funeral insurance for families",
    label: "FAMILIES",
    eyebrow: "FUNERAL INSURANCE · FAMILIES",
    title: "Family funeral insurance and practical support for relatives",
    summary: "Understand the service, arrangements and family support offered by each option.",
    heroAlt: "Family walking along a path",
    bullets: [
      "Review the actual scope of the funeral service.",
      "Plan the arrangements clearly in advance.",
      "Discuss payment options and the insured amount for each person."
    ],
    faqs: [
      {
        q: "Can it be adapted to different families?",
        a: "Check which relatives can join, what services each person needs and whether the plan covers the locations involved."
      }
    ],
    whatsappMessage: "Hello, I would like guidance about family funeral insurance.",
    metaTitle: "Family Funeral Insurance in Madrid",
    metaDescription: "Compare family funeral insurance and arrange future services with clear, personal guidance.",
    h1: "Family Funeral Insurance in Madrid"
  },
  "viaje-estudios": {
    name: "Travel insurance for students",
    label: "STUDENTS",
    eyebrow: "TRAVEL INSURANCE · STUDIES",
    title: "Travel insurance for study trips and longer stays abroad",
    summary: "Compare assistance, duration, destination and trip purpose so the plan fits your studies.",
    heroAlt: "Couple by the sea at sunset",
    bullets: [
      "Check whether the policy covers your entire period abroad.",
      "Understand limits, duration and assistance before travelling.",
      "Distinguish a study stay from a short leisure trip."
    ],
    faqs: [
      {
        q: "Is it the same as leisure travel insurance?",
        a: "Not always. The product may change according to the duration, destination and purpose of the trip."
      }
    ],
    whatsappMessage: "Hello, I would like guidance about travel insurance for students.",
    metaTitle: "Travel Insurance for Students in Madrid | Study Abroad",
    metaDescription: "Compare travel insurance for students and study stays abroad, with medical assistance and repatriation according to the plan.",
    h1: "Travel Insurance for Students"
  }
};
