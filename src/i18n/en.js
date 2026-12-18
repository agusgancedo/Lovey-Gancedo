// Textos del sitio en inglés. Misma estructura que es.js.
const en = {
  meta: {
    htmlLang: 'en',
    title: 'Lovey & Gancedo — Intellectual Property since 1936',
    description: 'Lovey & Gancedo — Intellectual property law firm since 1936. Trademarks and patents.',
  },

  nav: {
    '/empresa': 'The firm',
    '/servicios': 'Services',
    '/informacion-util': 'Useful information',
    '/requisitos': 'Requirements',
    '/links': 'Links',
  },

  common: {
    contact: 'Contact',
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main',
    language: 'Language',
    logoLabel: 'Lovey & Gancedo — go to home page',
  },

  footer: {
    note: 'Intellectual property since 1936.',
    navLabel: 'Footer',
    sections: 'Sections',
    contact: 'Contact',
    language: 'Language',
    rights: 'All rights reserved.',
  },

  home: {
    heroAlt: "Judge's gavel and scales on a desk, with a library in the background",
    lead: 'Trademarks and patents.',
    viewServices: 'View services',
    introEyebrow: 'The firm',
    introTitle: 'Introduction',
    intro: [
      'We are a law firm devoted to intellectual property. We advise companies and inventors on the protection of their trademarks, patents, utility models and industrial designs.',
      'Safeguarding our clients’ industrial and intellectual assets is at the heart of our work, with personalized attention and close follow-up of every filing.',
    ],
    exploreEyebrow: 'Explore',
    exploreTitle: 'Our sections',
    cardHints: {
      '/servicios': 'Trademarks, patents, models, designs and copyright.',
      '/informacion-util': 'Legislation, classifications and gazettes.',
      '/requisitos': 'Documents required for each filing.',
      '/links': 'National and international offices.',
    },
    contactEyebrow: 'Contact',
    contactTitle: 'Get in touch with the firm',
  },

  empresa: {
    title: 'The firm',
    eyebrow: 'Lovey & Gancedo',
    paragraphs: [
      'Lovey & Gancedo is a law firm devoted to intellectual property. We assist companies and inventors in protecting their trademarks, invention patents, utility models and industrial designs.',
      'We understand that bringing a product or service to market is a significant investment. That is why safeguarding and defending each client’s industrial and intellectual assets is at the heart of our work, from the first assessment to the follow-up of every filing.',
      'We provide personalized attention and clear information at every stage, so that intellectual property decisions are made with solid support and without unnecessary delays.',
      'When a project crosses borders, we coordinate the management of rights in other countries together with specialized professionals.',
    ],
  },

  servicios: {
    title: 'Services',
    eyebrow: 'Practice areas',
    areas: [
      {
        title: 'Trademarks',
        items: [
          'Advice on the choice of trademarks, slogans and advertising symbols.',
          'Clearance searches and registrability analysis.',
          'Selection of the classes in which goods and services should be protected.',
          'Preparation and filing of applications.',
          'Monitoring during prosecution and response to third-party oppositions.',
          'Expiry reminders and renewal of registrations.',
          'Assignment, license and transfer of ownership agreements.',
        ],
      },
      {
        title: 'Patents, utility models and industrial designs',
        items: [
          'Technical advice on the right protection for each invention.',
          'Novelty and prior art analysis.',
          'Preparation of specifications, drawings and figures.',
          'Translation of patent documents.',
          'License agreements.',
          'Monitoring of expiry dates and payment of annuities.',
        ],
      },
      {
        title: 'Intellectual property and copyright',
        items: [
          'Advice on the ways to protect different works.',
          'Preparation and filing of copyright deposits.',
          'Guidance on possible infringements.',
          'Drafting of license agreements.',
          'Expiry reminders and renewal of deposits.',
        ],
      },
      {
        title: 'Domain name registration',
        items: [
          'Domain name searches.',
          'Domain name registration procedures.',
          'Defense against third-party applications.',
          'Monitoring of potential conflicts affecting the domain name.',
        ],
      },
      {
        title: 'Technology transfer',
        items: [
          'Comprehensive advice on technology transfer agreements.',
          'Negotiation and drafting of the agreement.',
          'Filing before the competent authorities.',
        ],
      },
      {
        title: 'Litigation and out-of-court legal advice',
        items: [
          'License, confidentiality, franchise and transfer agreements.',
          'Assistance in mediation proceedings and subsequent court proceedings.',
          'Handling of litigation related to industrial and intellectual property.',
          'Guidance on infringements and unfair competition matters.',
        ],
      },
    ],
  },

  informacionUtil: {
    title: 'Useful information',
    eyebrow: 'Resources and regulations',
    groups: [
      {
        title: 'Legislation',
        items: [
          'Law 22,362 on Trademarks and Designations.',
          'Law 24,481 on Patents and Utility Models.',
          'Law 22,426 on Technology Transfer.',
          'Decree-Law 6673/63 on Industrial Models and Designs.',
          'Law 11,723 on Intellectual Property (copyright).',
        ],
      },
      {
        title: 'Classifications',
        items: [
          'Nice Classification: goods (classes 1 to 34) and services (classes 35 to 45), used for trademark registration.',
          'Locarno Classification, for industrial models and designs.',
          'International Patent Classification (IPC), for patents and utility models.',
        ],
      },
      {
        title: 'Gazettes',
        items: [
          'INPI Trademark Gazette: publishes applications so that third parties may file oppositions.',
          'INPI Patent Gazette: publishes patent and utility model applications.',
        ],
      },
      {
        title: 'Introduction to intellectual property law',
        items: [
          'Trademark: a sign that distinguishes goods or services. Registration lasts 10 years and can be renewed indefinitely.',
          'Invention patent: protects a new technical solution that involves an inventive step and is industrially applicable. It lasts 20 years from filing.',
          'Utility model: protects improvements in shape or configuration that provide a practical advantage. It lasts 10 years from filing.',
          'Industrial model or design: protects the appearance of a product. It lasts 5 years, renewable for two further equal periods.',
          'Copyright: protects literary, artistic and musical works and computer software, for the life of the author plus 70 years.',
        ],
      },
    ],
  },

  requisitos: {
    title: 'Requirements',
    eyebrow: 'Required documents',
    tramites: [
      {
        title: 'Trademark registration',
        items: [
          "Applicant's full name or company name, address and tax ID (CUIT, or foreign tax identification number).",
          'Trademark name and, if it has a logo, the image in digital format.',
          'Goods or services to be protected, to determine the classes.',
          'Power of attorney in favor of the firm.',
          'If foreign priority is claimed: certified copy of the original application.',
        ],
      },
      {
        title: 'Patents and utility models',
        items: [
          'Description, claims, abstract and drawings of the invention.',
          'Name and address of the inventors and the applicant.',
          'Assignment of rights, if the applicant is not the inventor.',
          'Power of attorney in favor of the firm.',
          'If priority is claimed: priority document and, where applicable, its translation.',
        ],
      },
      {
        title: 'Industrial models and designs',
        items: [
          'Photographs or drawings of the design from different views.',
          'Brief description of the product.',
          'Name and address of the designer and the owner.',
          'Power of attorney in favor of the firm.',
        ],
      },
      {
        title: 'Domain names',
        items: [
          'Domain name to be registered.',
          "Owner's details: full name or company name, address and tax ID (CUIT).",
          "Owner's tax credentials (clave fiscal), required to operate before NIC Argentina.",
        ],
      },
      {
        title: 'Copyright deposit',
        items: [
          'A copy of the work (printed or digital, depending on the type of work).',
          'Details of the author and, if different, of the rights holder.',
          'National Copyright Office (DNDA) application form.',
        ],
      },
    ],
    poderesTitle: 'Powers of attorney',
    poderesText: 'We have power of attorney templates in several languages. Contact us and we will send you the one you need.',
    poderes: [
      'Power of attorney in Spanish',
      'Power of attorney in Portuguese',
      'Power of attorney in English',
      'Power of attorney in French',
    ],
  },

  links: {
    title: 'Links',
    eyebrow: 'Reference offices',
    visit: 'Visit website',
    newTab: '(opens in a new tab)',
    organismos: {
      inpi: {
        sigla: 'INPI',
        nombre: 'National Institute of Industrial Property (Argentina)',
        descripcion: 'Argentine office in charge of trademark and patent registration.',
      },
      ompi: {
        sigla: 'WIPO',
        nombre: 'World Intellectual Property Organization',
        descripcion: 'Leading international organization for intellectual property.',
      },
      epo: {
        sigla: 'EPO',
        nombre: 'European Patent Office',
        descripcion: 'Patent office of the European Patent Organisation.',
      },
      uspto: {
        sigla: 'USPTO',
        nombre: 'United States Patent and Trademark Office',
        descripcion: 'Patent and trademark office of the United States.',
      },
    },
  },

  notFound: {
    title: 'Page not found',
    eyebrow: 'Error 404',
    back: 'Back to home',
  },
}

export default en
