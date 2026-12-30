export type Locale = 'en' | 'he' | 'ru' | 'ar';

export type PortfolioCategory = 'energy' | 'steel' | 'water';

export interface Translation {
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    home: string;
    about: string;
    academy: string;
    team: string;
    contact: string;
    careers: string;
    suppliers: string;
  };
  hero: {
    slides: Array<{
      tag: string;
      title: string;
      subtitle: string;
      cta: string;
    }>;
    scroll: string;
  };
  about: {
    label: string;
    title: string;
    description: string;
    fullStoryCta: string;
    stats: Array<{
      value: string;
      label: string;
      target?: number;
      prefix?: string;
      suffix?: string;
    }>;
    specializations: string[];
    pillars: Array<{ title: string; description: string }>;
  };
  lifecycle: {
    label: string;
    title: string;
    subtitle: string;
    steps: Array<{ id: string; title: string; detail: string }>;
    domainsLabel: string;
    domains: Array<{
      title: string;
      summary: string;
      highlights: string[];
    }>;
  };
  flagship: {
    label: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    packages: string;
    specs: Array<{ label: string; value: string }>;
    cta: string;
  };
  homeKinetic: {
    lifecycleTab: string;
    domainsTab: string;
    featuredMetric: string;
    network: {
      label: string;
      title: string;
      subtitle: string;
      cards: Array<{ title: string; description: string }>;
    };
    future: {
      label: string;
      title: string;
      subtitle: string;
      cards: Array<{ title: string; description: string }>;
    };
  };
  kesem: {
    label: string;
    title: string;
    subtitle: string;
    logoAlt: string;
    videoLabel: string;
    renderingLabel: string;
    renderingAlts: string[];
    renderingPills: string[];
    renderingCaption: string;
    facts: Array<{ label: string; value: string }>;
    systemsTitle: string;
    systems: string[];
    progressTitle: string;
    progressSubtitle: string;
    statusLabel: string;
    tracks: Array<{ title: string; description: string }>;
  };
  synergy: {
    label: string;
    title: string;
    subtitle: string;
    alliance: {
      heading: string;
      body: string;
    };
  };
  academy: {
    preview: {
      label: string;
      title: string;
      subtitle: string;
      pillars: Array<{ title: string; description: string }>;
      cta: string;
      supportTitle: string;
      supportBody: string;
    };
    page: {
      documentTitle: string;
      cleanupTitle: string;
      backToHome: string;
      label: string;
      title: string;
      subtitle: string;
      pillarLabel: string;
      pillars: Array<{ title: string; description: string }>;
      recognitionLabel: string;
      recognitionTitle: string;
      recognitionBody: string;
      recognitionAlt: string;
      certificationsLabel: string;
      certifications: string[];
      careersCta: string;
      contactCta: string;
    };
  };
  careers: {
    documentTitle: string;
    cleanupTitle: string;
    backToHome: string;
    label: string;
    title: string;
    subtitle: string;
    openPositions: string;
    positionsAvailable: string;
    generalApplication: {
      title: string;
      description: string;
      cta: string;
    };
    applyNow: string;
    close: string;
    overview: string;
    requirements: string;
    positions: Array<{
      id: string;
      title: string;
      department: string;
      description: string;
      requirements: string[];
    }>;
    form: {
      title: string;
      applyingFor: string;
      fullName: string;
      city: string;
      email: string;
      phone: string;
      resume: string;
      resumeHint: string;
      resumePlaceholder: string;
      submit: string;
    };
    toast: {
      title: string;
      message: string;
    };
  };
  suppliers: {
    documentTitle: string;
    cleanupTitle: string;
    backToHome: string;
    label: string;
    title: string;
    subtitle: string;
    partnerTypes: {
      title: string;
      items: Array<{ title: string; description: string }>;
    };
    form: {
      title: string;
      companyName: string;
      taxId: string;
      contactName: string;
      contactEmail: string;
      contactPhone: string;
      category: string;
      categoryPlaceholder: string;
      categories: {
        steelProcurement: string;
        pipingFittings: string;
        machiningTools: string;
        specializedServices: string;
      };
      attachment: string;
      attachmentHint: string;
      attachmentPlaceholder: string;
      attachmentSelected: string;
      message: string;
      submit: string;
    };
    toast: {
      title: string;
      message: string;
    };
  };
  team: {
    label: string;
    title: string;
    subtitle: string;
    members: Array<{
      id: string;
      name: string;
      role: string;
      image: string;
    }>;
  };
  projects: {
    label: string;
    title: string;
    subtitle: string;
    backToProjects: string;
    previousMedia: string;
    nextMedia: string;
    /** "Since {year}" pattern for ongoing engagements. */
    since: string;
    /** Keyed by project id; missing entries fall back to the English data. */
    titles: Record<string, string>;
    clients?: Record<string, string>;
    locations?: Record<string, string>;
    fullDetails?: Record<string, string>;
    /** Keyed by the English category in `src/data/projects.ts`. */
    categories: Record<string, string>;
    /** Keyed by the English city in `src/data/projects.ts`. */
    cities: Record<string, string>;
    detail: {
      datasheet: string;
      projectName: string;
      client: string;
      timeline: string;
      location: string;
      scope: string;
    };
  };
  portfolio: {
    label: string;
    title: string;
    subtitle: string;
    filters: Record<PortfolioCategory, string>;
    coreExpertise: string;
    sectors: Record<
      PortfolioCategory,
      {
        summary: string;
        expertise: string[];
      }
    >;
  };
  credibility: {
    label: string;
    title: string;
    subtitle: string;
    dunsProfile: string;
    bdiProfile: string;
    principalPartner: string;
    partners: Record<
      'najami' | 'zatout',
      {
        name: string;
        focus: string;
        description: string;
        capabilities: string[];
      }
    >;
  };
  cta: {
    label: string;
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
    wazeNavigate: string;
  };
  footer: {
    brandDescription: string;
    form: {
      title: string;
      name: string;
      email: string;
      mobilePhone: string;
      company: string;
      message: string;
      attachment: string;
      attachmentDrop: string;
      attachmentSelected: string;
      preferredTime: string;
      meetingPlaceholder: string;
      meetingSlots: string[];
      submit: string;
    };
    toast: {
      title: string;
      message: string;
    };
    columns: {
      headquarters: string;
      addressLine1: string;
      addressLine2: string;
      address: string;
      commercial: string;
      telLabel: string;
      emailLabel: string;
      phoneLabel: string;
      email: string;
      navigation: string;
      legal: string;
      privacy: string;
      terms: string;
    };
    copyright: string;
  };
  partners: {
    label: string;
    title: string;
    subtitle: string;
  };
  aboutPage: {
    documentTitle: string;
    backToHome: string;
    eyebrow: string;
    headline: string[];
    subtitle: string;
    testimonials: {
      title: string;
      previous: string;
      next: string;
      item: string;
      items: Array<{ id: string; quote: string; author: string; role: string }>;
    };
  };
  forms: {
    sending: string;
    errors: {
      invalid: string;
      fileTooLarge: string;
      fileType: string;
      unavailable: string;
    };
  };
  accessibility: {
    title: string;
    open: string;
    close: string;
    highContrast: string;
    fontSize: string;
    fontScale: string[];
    decreaseFont: string;
    increaseFont: string;
    highlightLinks: string;
    reduceMotion: string;
    readableSpacing: string;
    statement: string;
    reset: string;
    on: string;
    off: string;
    quickActions: string;
    call: string;
    whatsapp: string;
  };
}
