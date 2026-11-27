import { SITE_IMAGES } from '../data/arpaContent';

export type Language = 'en' | 'bn';

export interface NavTranslationItem {
  id: string;
  label: string;
  href: string;
  isRoute?: boolean;
}

export interface PillarTranslation {
  id: 'mission' | 'vision' | 'values';
  indexLabel: string;
  title: string;
  summary: string;
  points: string[];
}

export interface ProgramTranslation {
  id: string;
  indexLabel: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  sampleFocusAreas: string[];
  accentBg: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ImpactStatTranslation {
  id: string;
  label: string;
  value: number;
  suffix: string;
  note: string;
}

export interface ActivityTranslation {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  summary: string;
  body: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export type GalleryCategoryKey =
  | 'All'
  | 'Education'
  | 'Community'
  | 'Environment'
  | 'Empowerment';

export interface GalleryTranslation {
  id: string;
  title: string;
  categoryKey: Exclude<GalleryCategoryKey, 'All'>;
  categoryLabel: string;
  caption: string;
  image: string;
  aspectClass: string;
}

export interface NewsTranslation {
  id: string;
  kind: 'news' | 'event';
  date: string;
  category: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  eventMeta?: string;
}

export interface ParticipationActionTranslation {
  id: 'partner' | 'volunteer' | 'support' | 'share_story';
  title: string;
  description: string;
  buttonLabel: string;
  statusNote: string;
}

export interface SiteTranslations {
  meta: {
    pageTitle: string;
    treePlantationTitle: string;
    logoAriaLabel: string;
    skipToContent: string;
    backToTop: string;
  };
  nav: {
    links: NavTranslationItem[];
    treePlantationLabel: string;
    cta: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    languageGroupLabel: string;
  };
  hero: {
    tagline: string;
    headline: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    disclaimerNote: string;
    imageAlt: string;
    imageCaption: string;
  };
  about: {
    kicker: string;
    heading: string;
    intro: string;
    extended: string;
    imageAlt: string;
    imageCaption: string;
    pillars: PillarTranslation[];
  };
  programs: {
    kicker: string;
    heading: string;
    subtitle: string;
    exploreMore: string;
    briefSuffix: string;
    focusAreasHeading: string;
    items: ProgramTranslation[];
  };
  treePlantation: {
    kicker: string;
    heading: string;
    description: string;
    secondaryNote: string;
    ctaLabel: string;
    pageLinkLabel: string;
    imageAlt: string;
    imageCaption: string;
  };
  treePlantationPage: {
    kicker: string;
    heading: string;
    description: string;
    backHome: string;
    openExternalLabel: string;
    iframeTitle: string;
    sourceLabel: string;
    fallbackNote: string;
  };
  impact: {
    kicker: string;
    heading: string;
    statement: string;
    subtitle: string;
    portraitAlt: string;
    portraitCaption: string;
    stats: ImpactStatTranslation[];
  };
  activities: {
    kicker: string;
    heading: string;
    featuredSubheading: string;
    subtitle: string;
    viewDetails: string;
    items: ActivityTranslation[];
  };
  gallery: {
    kicker: string;
    heading: string;
    subheading: string;
    clickToExpand: string;
    closeLightbox: string;
    prevImage: string;
    nextImage: string;
    filterGroupLabel: string;
    filters: { key: GalleryCategoryKey; label: string }[];
    items: GalleryTranslation[];
  };
  news: {
    kicker: string;
    heading: string;
    subtitle: string;
    latestNewsHeading: string;
    upcomingEventsHeading: string;
    readMore: string;
    items: NewsTranslation[];
  };
  getInvolved: {
    kicker: string;
    heading: string;
    supportingText: string;
    actions: ParticipationActionTranslation[];
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    officeHeading: string;
    officeNotice: string;
    addressLabel: string;
    addressLines: string[];
    emailLabel: string;
    email: string;
    phoneLabel: string;
    phone: string;
    officeHours: string;
    socialLabel: string;
    socialLinks: { label: string; href: string }[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      demoNotice: string;
      submitButton: string;
      errors: {
        name: string;
        email: string;
        subject: string;
        message: string;
      };
      success: {
        heading: string;
        messagePrefix: string;
        messageBody: string;
        subjectPrefix: string;
        replyEmailPrefix: string;
        resetButton: string;
      };
    };
  };
  footer: {
    intro: string;
    quickLinksHeading: string;
    programsHeading: string;
    contactHeading: string;
    copyright: string;
    designNote: string;
  };
  modals: {
    close: string;
    closeAria: string;
    getInvolvedAction: string;
    getInvolvedModal: {
      title: string;
      pathwayLabel: string;
      pathways: {
        id: 'Volunteer' | 'Partner' | 'Support' | 'Story';
        label: string;
        description: string;
      }[];
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      noteLabel: string;
      notePlaceholder: string;
      demoTag: string;
      submitButton: string;
      errorName: string;
      errorEmail: string;
      successHeading: string;
      successBody: (name: string, pathwayLabel: string) => string;
      doneButton: string;
    };
  };
}

export const translations: Record<Language, SiteTranslations> = {
  en: {
    meta: {
      pageTitle: 'ARPA — Growing a Greener Future, Together',
      treePlantationTitle: 'ARPA — Tree Plantation Platform',
      logoAriaLabel: 'ARPA Home',
      skipToContent: 'Skip to main content',
      backToTop: 'Back to top',
    },
    nav: {
      links: [
        { id: 'home', label: 'Home', href: '#home' },
        { id: 'about', label: 'About Us', href: '#about' },
        { id: 'programs', label: 'Our Programs', href: '#programs' },
        { id: 'activities', label: 'Our Activities', href: '#activities' },
        { id: 'gallery', label: 'Gallery', href: '#gallery' },
        { id: 'news', label: 'News & Events', href: '#news' },
        { id: 'contact', label: 'Contact', href: '#contact' },
      ],
      treePlantationLabel: 'Tree Plantation',
      cta: 'Get Involved',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      languageGroupLabel: 'Select language',
    },
    hero: {
      tagline: 'People • Nature • Stewardship',
      headline: 'Growing a Greener Future, Together.',
      supportingText:
        'Working with communities to create meaningful change, protect nature and build a more sustainable future.',
      primaryCta: 'Discover Our Work',
      secondaryCta: 'Tree Plantation',
      disclaimerNote:
        'Editorial placeholder note: sample focus areas, outreach figures, and contact details are ready to be replaced with official ARPA data.',
      imageAlt:
        'Bangladeshi community members and youth caring for newly planted saplings along a sunlit green village path',
      imageCaption: 'Community plantation & shared stewardship',
    },
    about: {
      kicker: '01 · Who We Are',
      heading: 'Rooted in listening, shaped by shared effort.',
      intro:
        'ARPA is committed to supporting thoughtful, community-led change built on mutual respect, steady collaboration, and care for people and place.',
      extended:
        'Rather than arriving with rigid answers, we believe lasting progress grows when neighbors, educators, and local stewards plan and act side by side. The statements below serve as an editable foundation ready for ARPA’s official records.',
      imageAlt:
        'Bangladeshi educators and residents reviewing community notes together under tree shade in a brick courtyard',
      imageCaption:
        'Fig. 01 — Neighborhood planning and open conversation in a shaded courtyard.',
      pillars: [
        {
          id: 'mission',
          indexLabel: '01',
          title: 'Our Mission',
          summary:
            'To walk alongside communities in practical initiatives that strengthen everyday dignity, shared learning, and local resilience.',
          points: [
            'Listen first to neighborhood priorities',
            'Support initiatives that remain locally owned',
            'Work with quiet honesty and clear accountability',
          ],
        },
        {
          id: 'vision',
          indexLabel: '02',
          title: 'Our Vision',
          summary:
            'A warm, inclusive society where every person has the space to learn, contribute, and care for the world around them.',
          points: [
            'Welcoming spaces for children and lifelong learners',
            'Healthy rivers, soil, and living landscapes',
            'Partnerships anchored in trust across generations',
          ],
        },
        {
          id: 'values',
          indexLabel: '03',
          title: 'Our Values',
          summary:
            'Simple, human principles that guide every conversation and field visit.',
          points: [
            'Human dignity and quiet respect',
            'Openness and shared responsibility',
            'Care for nature and lasting simplicity',
          ],
        },
      ],
    },
    programs: {
      kicker: '02 · Program Framework',
      heading: 'Our Areas of Work',
      subtitle:
        'The focus areas below are illustrative examples showing how ARPA’s official programs can be organized once confirmed.',
      exploreMore: 'Explore More',
      briefSuffix: 'Sample Program Brief',
      focusAreasHeading: 'Illustrative Focus Areas',
      items: [
        {
          id: 'education',
          indexLabel: '01 · Sample Category',
          title: 'Education',
          shortDescription:
            'Welcoming village classrooms, neighborhood reading corners, and steady mentorship that nurture curiosity in young learners.',
          fullDescription:
            'This illustrative area demonstrates how ARPA can present learning initiatives—from sunlit community classrooms and book lending libraries to peer mentorship co-created with local teachers. Replace with confirmed ARPA education work.',
          sampleFocusAreas: [
            'Community reading rooms and multilingual books',
            'Supportive early-grade learning circles',
            'Teacher exchange and volunteer mentorship',
          ],
          accentBg: '#E7F3EB',
          image: SITE_IMAGES.programEducation,
          imageAlt:
            'Children and a teacher reading illustrated books together inside a sunlit bamboo-and-brick village classroom',
          featured: true,
        },
        {
          id: 'environment',
          indexLabel: '02 · Sample Category',
          title: 'Environment',
          shortDescription:
            'Protecting riverbanks with native saplings, caring for shared water, and supporting everyday climate resilience.',
          fullDescription:
            'This sample category models environmental stewardship—focusing on riverbank planting, native tree nurseries, and local watershed care led by community volunteers.',
          sampleFocusAreas: [
            'Riverbank sapling planting and native flora care',
            'Watershed protection and rainwater harvesting',
            'Local climate awareness gatherings',
          ],
          accentBg: '#DCE9DF',
          image: SITE_IMAGES.programEnvironment,
          imageAlt:
            'Community volunteers planting native saplings along a misty river embankment in rural Bangladesh',
        },
        {
          id: 'community-development',
          indexLabel: '03 · Sample Category',
          title: 'Community Development',
          shortDescription:
            'Shared courtyard gardens, clean public gathering spaces, and neighborhood-led planning for everyday resilience.',
          fullDescription:
            'This sample category shows how ARPA can profile grassroots infrastructure, shared kitchen gardens, and neighborhood planning dialogues led by residents themselves.',
          sampleFocusAreas: [
            'Courtyard food gardens and seed sharing',
            'Participatory neighborhood mapping',
            'Safe, accessible community gathering spots',
          ],
          accentBg: '#F3E9D5',
          image: SITE_IMAGES.programCommunity,
          imageAlt:
            'Neighbors tending raised vegetable beds together in a sunny rural courtyard garden',
        },
        {
          id: 'social-empowerment',
          indexLabel: '04 · Sample Category',
          title: 'Social Empowerment',
          shortDescription:
            'Artisan craft collectives, practical skills training, and dignified livelihood pathways for women and young adults.',
          fullDescription:
            'This sample category illustrates collaborative livelihood spaces—supporting women-led jute and handloom craft groups alongside practical digital and financial skills.',
          sampleFocusAreas: [
            'Women-led handloom and jute craft collectives',
            'Youth digital literacy and practical training',
            'Fair market connections and peer networks',
          ],
          accentBg: '#E2EDF5',
          image: SITE_IMAGES.programEmpowerment,
          imageAlt:
            'Bangladeshi women artisans weaving natural jute baskets and textiles together in a sunlit workshop',
        },
      ],
    },
    treePlantation: {
      kicker: '03 · Tree Plantation',
      heading: 'Growing a Greener Tomorrow.',
      description:
        'Discover our tree plantation platform and explore the work, initiatives and digital experience dedicated to creating a greener future.',
      secondaryNote:
        'Connected directly to ARPA’s dedicated tree plantation web platform.',
      ctaLabel: 'Explore Tree Plantation',
      pageLinkLabel: 'View Platform Overview',
      imageAlt:
        'A Bangladeshi volunteer watering a protected young sapling inside a woven bamboo guard in morning sunlight',
      imageCaption:
        'Steady care after planting—watering and protecting a young sapling in a village courtyard.',
    },
    treePlantationPage: {
      kicker: 'ARPA Initiative · /tree-plantation',
      heading: 'Tree Plantation',
      description:
        'Discover our tree plantation platform and explore the work, initiatives and digital experience dedicated to creating a greener future.',
      backHome: 'Back to ARPA',
      openExternalLabel: 'Explore Tree Plantation',
      iframeTitle: 'ARPA Tree Plantation Platform',
      sourceLabel: 'Connected Platform',
      fallbackNote:
        'If the embedded view does not appear in your browser, open the Tree Plantation platform directly in a new tab.',
    },
    impact: {
      kicker: '04 · Outreach Framework',
      heading: 'Small Actions. Meaningful Change.',
      statement:
        'Real progress rarely arrives loudly. It is built day by day—in quiet classrooms, shaded courtyards, and neighbors choosing to care together.',
      subtitle:
        'Editable placeholder figures below show where verified ARPA outreach numbers will sit once published.',
      portraitAlt:
        'A Bangladeshi community volunteer smiling gently while holding a young sapling and field notebook',
      portraitCaption:
        'Field volunteer caring for young saplings · Sample portrait',
      stats: [
        {
          id: 'communities',
          label: 'Communities Reached',
          value: 24,
          suffix: '+',
          note: 'Sample placeholder',
        },
        {
          id: 'programs',
          label: 'Programs Completed',
          value: 18,
          suffix: '',
          note: 'Sample placeholder',
        },
        {
          id: 'volunteers',
          label: 'Volunteers',
          value: 140,
          suffix: '+',
          note: 'Sample placeholder',
        },
        {
          id: 'people',
          label: 'People Engaged',
          value: 3200,
          suffix: '+',
          note: 'Sample placeholder',
        },
      ],
    },
    activities: {
      kicker: '05 · Our Activities',
      heading: 'Our Activities',
      featuredSubheading: 'Featured Projects',
      subtitle:
        'A visual report of illustrative field initiatives. Each brief can be updated with verified ARPA project records.',
      viewDetails: 'View Details',
      items: [
        {
          id: 'clean-water-courtyard',
          title: 'Shared Safe Water & Courtyard Care',
          category: 'Community Development',
          dateLabel: 'Sample Field Report · Ongoing Framework',
          summary:
            'An illustrative project showing how clean, well-maintained neighborhood water stations bring ease, safety, and shared stewardship to daily family life.',
          body: [
            'Safe drinking water near home saves hours of daily effort and strengthens community health. This illustrative field report outlines a brick-paved shared water courtyard maintained jointly by neighboring households.',
            'Local caretakers coordinate simple routine checks and keep surrounding drainage clean for everyone.',
            'Placeholder Note: Replace this entry with confirmed ARPA field project reports and dates.',
          ],
          image: SITE_IMAGES.activityFeatured,
          imageAlt:
            'Bangladeshi neighbors gathered around a clean brick-paved community water station shaded by neem and banana trees',
          featured: true,
        },
        {
          id: 'dhaka-youth-skills',
          title: 'Youth Dialogue & Practical Skills Studio',
          category: 'Social Empowerment',
          dateLabel: 'Sample Field Report · Dhaka',
          summary:
            'Peer-led workshops where young adults collaborate on local problem-solving, digital tools, and civic leadership.',
          body: [
            'Young people bring energy and practical insight when given welcoming spaces to test ideas together. This sample brief profiles collaborative study tables and peer mentorship.',
            'Update this entry in src/i18n/translations.ts with verified ARPA youth initiatives.',
          ],
          image: SITE_IMAGES.activityYouth,
          imageAlt:
            'Young adults in Dhaka smiling and collaborating around timber tables with notebooks and laptops',
        },
        {
          id: 'pavilion-community-forum',
          title: 'Open Listening Circles & Joint Planning',
          category: 'Community Dialogue',
          dateLabel: 'Sample Field Report · Annual Gathering',
          summary:
            'Open-air gatherings bringing elders, educators, and local organizers together to listen and review shared priorities.',
          body: [
            'Before any initiative begins, open conversation helps ensure every voice is heard with respect. This placeholder brief models an annual community listening forum.',
            'Replace with official ARPA event summaries and community notes.',
          ],
          image: SITE_IMAGES.activityDialogue,
          imageAlt:
            'Community members seated in a circle inside an open-air timber pavilion surrounded by greenery',
        },
      ],
    },
    gallery: {
      kicker: '06 · Our Gallery',
      heading: 'Moments That Matter',
      subheading:
        'Quiet glimpses of learning, teamwork, and everyday care. Select any photograph to view it larger.',
      clickToExpand: 'View photograph',
      closeLightbox: 'Close lightbox',
      prevImage: 'Previous image',
      nextImage: 'Next image',
      filterGroupLabel: 'Filter gallery by theme',
      filters: [
        { key: 'All', label: 'All' },
        { key: 'Education', label: 'Education' },
        { key: 'Community', label: 'Community' },
        { key: 'Environment', label: 'Environment' },
        { key: 'Empowerment', label: 'Empowerment' },
      ],
      items: [
        {
          id: 'gal-1',
          title: 'Terraced Freshwater Channel',
          categoryKey: 'Environment',
          categoryLabel: 'Environment',
          caption:
            'Clean mountain stream feeding terraced fields in soft morning mist.',
          image: SITE_IMAGES.galleryWater,
          aspectClass: 'aspect-[3/4]',
        },
        {
          id: 'gal-2',
          title: 'Morning Reading Circle',
          categoryKey: 'Education',
          categoryLabel: 'Education',
          caption:
            'Students gathered around a sunlit wooden table with storybooks.',
          image: SITE_IMAGES.galleryClassroom,
          aspectClass: 'aspect-[4/3]',
        },
        {
          id: 'gal-3',
          title: 'Riverbank Sapling Care',
          categoryKey: 'Environment',
          categoryLabel: 'Environment',
          caption:
            'Volunteers planting young trees along a quiet riverside at dusk.',
          image: SITE_IMAGES.galleryRiver,
          aspectClass: 'aspect-[4/3]',
        },
        {
          id: 'gal-4',
          title: 'Shared Courtyard Notes',
          categoryKey: 'Community',
          categoryLabel: 'Community',
          caption:
            'Facilitators reviewing field sketches together under courtyard shade.',
          image: SITE_IMAGES.galleryCourtyard,
          aspectClass: 'aspect-[4/3]',
        },
        {
          id: 'gal-5',
          title: 'Textile & Design Studio',
          categoryKey: 'Empowerment',
          categoryLabel: 'Empowerment',
          caption:
            'Women and young designers collaborating over woven fabrics and sketches.',
          image: SITE_IMAGES.galleryStudio,
          aspectClass: 'aspect-[4/3]',
        },
        {
          id: 'gal-6',
          title: 'Planning Table Dialogue',
          categoryKey: 'Community',
          categoryLabel: 'Community',
          caption:
            'Neighbors seated together over shared maps in a timber pavilion.',
          image: SITE_IMAGES.galleryTable,
          aspectClass: 'aspect-[4/3]',
        },
        {
          id: 'gal-7',
          title: 'Field Journals & Morning Tea',
          categoryKey: 'Community',
          categoryLabel: 'Community',
          caption:
            'Handwritten project notes and maps prepared before field visits.',
          image: SITE_IMAGES.galleryDesk,
          aspectClass: 'aspect-[16/9]',
        },
      ],
    },
    news: {
      kicker: '07 · Journal & Calendar',
      heading: 'News & Events',
      subtitle:
        'Sample dispatches and upcoming gatherings demonstrating ARPA’s editorial news layout.',
      latestNewsHeading: 'Latest News',
      upcomingEventsHeading: 'Upcoming Events',
      readMore: 'Read More',
      items: [
        {
          id: 'news-1',
          kind: 'news',
          date: 'Sample Date · Editorial Note',
          category: 'Organizational Update',
          title:
            'Sharing Stories With Clarity: ARPA’s Bilingual Community Journal',
          excerpt:
            'How thoughtful documentation in both English and Bangla helps communities, volunteers, and partners stay connected with honesty and warmth.',
          body: [
            'Good communication feels like an open conversation. This sample editorial note shows how ARPA can share reflections from the field, annual updates, and neighborhood voices in both English and Bangla.',
            'Every article, date, and summary sits cleanly in a centralized file so editors can publish verified news quickly.',
            'Placeholder Notice: Replace this sample dispatch with official ARPA news.',
          ],
          image: SITE_IMAGES.newsFeatured,
          imageAlt:
            'Handwritten field notebooks, community maps, brass pen, and clay tea cups on a teak veranda table',
          featured: true,
        },
        {
          id: 'news-2',
          kind: 'event',
          date: 'Sample Date · Upcoming Event',
          category: 'Community Gathering',
          eventMeta: 'Open Neighborhood Workshop · Placeholder',
          title: 'Seasonal Courtyard Garden & Composting Day',
          excerpt:
            'An illustrative community workshop inviting neighbors to share seeds, tools, and practical gardening knowledge.',
          body: [
            'Shared green spaces flourish when neighbors learn side by side. This sample event listing models how upcoming workshops can be shared clearly.',
            'Update with official ARPA event dates, times, and locations when scheduled.',
          ],
          image: SITE_IMAGES.newsCommunity,
          imageAlt:
            'Residents caring for raised vegetable garden beds in morning sunlight',
        },
        {
          id: 'news-3',
          kind: 'event',
          date: 'Sample Date · Upcoming Event',
          category: 'Education & Youth',
          eventMeta: 'Volunteer Reading Morning · Placeholder',
          title: 'Community Library Reading Morning for Young Learners',
          excerpt:
            'A quiet morning gathering welcoming volunteer storytellers and neighborhood families into a sunlit reading space.',
          body: [
            'Encouraging a love of reading begins with patience and welcoming spaces. This sample event card illustrates how ARPA can announce upcoming learning gatherings.',
            'Replace with confirmed ARPA community schedules.',
          ],
          image: SITE_IMAGES.newsReading,
          imageAlt:
            'A student quietly reading a book beside sunlit wooden bookshelves in a community library',
        },
      ],
    },
    getInvolved: {
      kicker: '08 · Community Participation',
      heading: 'Be Part of a Greener Tomorrow.',
      supportingText:
        'Whether through volunteering locally, partnering as an organization, or sharing community stories, transparent participation helps initiatives grow sustainably.',
      actions: [
        {
          id: 'volunteer',
          title: 'Join as a Volunteer',
          description:
            'Express interest in supporting local tree care, workshops, and community learning sessions.',
          buttonLabel: 'Submit Volunteer Interest',
          statusNote: 'Frontend inquiry form',
        },
        {
          id: 'partner',
          title: 'Partner With ARPA',
          description:
            'Collaborate as a school, civic group, or local organization on community and environmental initiatives.',
          buttonLabel: 'Explore Partnership',
          statusNote: 'Frontend inquiry form',
        },
        {
          id: 'support',
          title: 'Support Environmental Activities',
          description:
            'Connect with ARPA to explore partnership or support opportunities once official channels are linked.',
          buttonLabel: 'Express Support Interest',
          statusNote: 'Inquiry form · No live payment gateway',
        },
        {
          id: 'share_story',
          title: 'Share Your Plantation Story',
          description:
            'Send notes or reflections about community tree care in your neighborhood for editorial review.',
          buttonLabel: 'Share a Story Note',
          statusNote: 'Frontend inquiry form',
        },
      ],
    },
    contact: {
      kicker: '09 · Contact Us',
      heading: 'We Would Love to Hear From You',
      subtitle:
        'Questions about volunteering, tree plantation initiatives, or ARPA’s work? Write to us using the form beside our office details.',
      officeHeading: 'Office & Channels',
      officeNotice:
        'Editable placeholder details shown below. Replace with official ARPA office address, email, and telephone numbers.',
      addressLabel: 'Address (Placeholder)',
      addressLines: [
        'ARPA Coordination Office (Placeholder)',
        'House / Road Address Line 1',
        'Dhaka, Bangladesh (Sample Location)',
      ],
      emailLabel: 'Email (Placeholder)',
      email: 'contact@arpa-placeholder.org',
      phoneLabel: 'Phone (Placeholder)',
      phone: '+880 1000-000000 (Placeholder)',
      officeHours: 'Sunday – Thursday · 09:30 – 17:30 (Sample Hours)',
      socialLabel: 'Social Channels (Placeholders)',
      socialLinks: [
        { label: 'LinkedIn', href: '#contact' },
        { label: 'Facebook', href: '#contact' },
        { label: 'Instagram', href: '#contact' },
      ],
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'Your Email',
        emailPlaceholder: 'you@example.org',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'What would you like to discuss?',
        messageLabel: 'Your Message',
        messagePlaceholder: 'Write your message here...',
        demoNotice:
          'Frontend demonstration form · Submissions are validated locally and not sent to a live server.',
        submitButton: 'Send Message',
        errors: {
          name: 'Please enter your name (at least 2 characters).',
          email: 'Please enter a valid email address.',
          subject: 'Please enter a brief subject (at least 3 characters).',
          message: 'Please write a message of at least 10 characters.',
        },
        success: {
          heading: 'Message Validated (Frontend Demonstration)',
          messagePrefix: 'Thank you,',
          messageBody:
            'Your inquiry passed validation in this browser preview. Once connected to ARPA’s mail server, messages will be delivered directly to the team.',
          subjectPrefix: 'Subject:',
          replyEmailPrefix: 'Reply Email:',
          resetButton: 'Send Another Message',
        },
      },
    },
    footer: {
      intro:
        'ARPA works with communities to nurture inclusive learning, environmental care, and lasting human dignity through honest collaboration.',
      quickLinksHeading: 'Navigation',
      programsHeading: 'Sample Areas',
      contactHeading: 'Contact Details',
      copyright: `© ${new Date().getFullYear()} ARPA. All rights reserved. Editable organizational template.`,
      designNote: 'Bilingual Edition · English & বাংলা',
    },
    modals: {
      close: 'Close',
      closeAria: 'Close modal',
      getInvolvedAction: 'Get Involved With ARPA',
      getInvolvedModal: {
        title: 'Get Involved With ARPA',
        pathwayLabel: 'Choose how you would like to join',
        pathways: [
          {
            id: 'Volunteer',
            label: 'Volunteer',
            description:
              'Lend your time, local experience, or care skills to community plantation and learning activities.',
          },
          {
            id: 'Partner',
            label: 'Partner',
            description:
              'Connect as a school, civic group, or nonprofit organization to explore joint initiatives.',
          },
          {
            id: 'Support',
            label: 'Support',
            description:
              'Express interest in supporting ARPA’s environmental and community activities. Official funding channels require backend setup.',
          },
          {
            id: 'Story',
            label: 'Share Story',
            description:
              'Submit a community plantation or stewardship reflection for ARPA’s editorial review.',
          },
        ],
        nameLabel: 'Your Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'Your Email',
        emailPlaceholder: 'you@example.org',
        noteLabel: 'Short Note (Optional)',
        notePlaceholder: 'Share your message or plantation story...',
        demoTag: 'Frontend demonstration only',
        submitButton: 'Submit Interest',
        errorName: 'Please enter your name (at least 2 characters).',
        errorEmail: 'Please enter a valid email address.',
        successHeading: 'Interest Recorded (Frontend Demo)',
        successBody: (name, pathwayLabel) =>
          `Thank you, ${name}. Your interest in "${pathwayLabel}" was validated locally as a frontend preview. Connect ARPA’s official backend before accepting live submissions.`,
        doneButton: 'Done',
      },
    },
  },

  bn: {
    meta: {
      pageTitle: 'ARPA — একসাথে গড়ি সবুজ ও সুন্দর ভবিষ্যৎ',
      treePlantationTitle: 'ARPA — বৃক্ষরোপণ প্ল্যাটফর্ম',
      logoAriaLabel: 'ARPA মূল পাতা',
      skipToContent: 'মূল বিষয়বস্তুতে যান',
      backToTop: 'উপরে ফিরে যান',
    },
    nav: {
      links: [
        { id: 'home', label: 'হোম', href: '#home' },
        { id: 'about', label: 'আমাদের সম্পর্কে', href: '#about' },
        { id: 'programs', label: 'আমাদের কর্মসূচি', href: '#programs' },
        { id: 'activities', label: 'আমাদের কার্যক্রম', href: '#activities' },
        { id: 'gallery', label: 'গ্যালারি', href: '#gallery' },
        { id: 'news', label: 'সংবাদ ও ইভেন্ট', href: '#news' },
        { id: 'contact', label: 'যোগাযোগ', href: '#contact' },
      ],
      treePlantationLabel: 'বৃক্ষরোপণ',
      cta: 'যুক্ত হোন',
      openMenuLabel: 'নেভিগেশন মেনু খুলুন',
      closeMenuLabel: 'নেভিগেশন মেনু বন্ধ করুন',
      languageGroupLabel: 'ভাষা নির্বাচন করুন',
    },
    hero: {
      tagline: 'মানুষ • প্রকৃতি • সম্মিলিত যত্ন',
      headline: 'একসাথে গড়ি সবুজ ও সুন্দর ভবিষ্যৎ।',
      supportingText:
        'প্রকৃতি সংরক্ষণ, মানুষের উন্নয়ন এবং টেকসই ভবিষ্যৎ গড়তে আমরা কাজ করি মানুষের সঙ্গে, মানুষের জন্য।',
      primaryCta: 'আমাদের কার্যক্রম',
      secondaryCta: 'বৃক্ষরোপণ',
      disclaimerNote:
        'সম্পাদনা নোট: নিচের কর্মক্ষেত্র, নমুনা পরিসংখ্যান এবং যোগাযোগের তথ্য ARPA-এর আনুষ্ঠানিক তথ্য দিয়ে সহজেই হালনাগাদযোগ্য।',
      imageAlt:
        'সকালের রোদে সবুজ গ্রামীণ পথে নতুন চারাগাছ রোপণ ও পরিচর্যায় ব্যস্ত বাংলাদেশি গ্রামবাসী ও তরুণরা',
      imageCaption: 'সম্প্রদায়ের অংশগ্রহণে বৃক্ষরোপণ ও পরিচর্যা',
    },
    about: {
      kicker: '০১ · আমরা কারা',
      heading: 'মনোযোগী শ্রবণ আর সম্মিলিত প্রচেষ্টায় গড়ে ওঠা পথচলা।',
      intro:
        'পারস্পরিক শ্রদ্ধা, আন্তরিক সহযোগিতা এবং মানুষ ও প্রকৃতির প্রতি যত্নশীল দায়িত্ববোধ নিয়ে সম্প্রদায়-নেতৃত্বাধীন ইতিবাচক পরিবর্তনকে এগিয়ে নিতে ARPA প্রতিশ্রুতিবদ্ধ।',
      extended:
        'বাইরে থেকে চাপিয়ে দেওয়া সমাধানের বদলে আমরা বিশ্বাস করি—প্রতিবেশী, শিক্ষক ও স্থানীয় মানুষের যৌথ ভাবনা থেকেই টেকসই পরিবর্তন জন্ম নেয়। নিচের বিবরণগুলো ARPA-এর আনুষ্ঠানিক তথ্যের জন্য সহজ সম্পাদনাযোগ্য ভিত্তি হিসেবে রাখা হয়েছে।',
      imageAlt:
        'গাছের ছায়ায় ইটের প্রাঙ্গণে বসে স্থানীয় শিক্ষক ও বাসিন্দাদের নোট ও মানচিত্র পর্যালোচনার দৃশ্য',
      imageCaption:
        'চিত্র ০১ — ছায়াঘেরা প্রাঙ্গণে পাড়াভিত্তিক পরিকল্পনা ও উন্মুক্ত আলোচনা।',
      pillars: [
        {
          id: 'mission',
          indexLabel: '০১',
          title: 'আমাদের লক্ষ্য',
          summary:
            'বাস্তবসম্মত ও সম্প্রদায়-নেতৃত্বাধীন উদ্যোগের পাশে দাঁড়ানো, যা মানুষের দৈনন্দিন মর্যাদা, যৌথ শিক্ষা এবং সহনশীলতাকে শক্তিশালী করে।',
          points: [
            'স্থানীয় মানুষের অগ্রাধিকার মনোযোগ দিয়ে শোনা',
            'সম্প্রদায়ের নিজস্ব উদ্যোগকে টেকসইভাবে এগিয়ে নেওয়া',
            'স্বচ্ছতা ও মানবিক দায়িত্বশীলতার সাথে কাজ করা',
          ],
        },
        {
          id: 'vision',
          indexLabel: '০২',
          title: 'আমাদের ভবিষ্যৎ ভাবনা',
          summary:
            'এমন একটি উষ্ণ ও অন্তর্ভুক্তিমূলক সমাজ, যেখানে প্রতিটি মানুষ শেখার, অবদান রাখার এবং চারপাশের প্রকৃতিকে আগলে রাখার সুযোগ পাবে।',
          points: [
            'শিশু ও সব বয়সী শিক্ষার্থীর জন্য স্বাগতপূর্ণ শিক্ষাপরিবেশ',
            'সুস্থ নদী, উর্বর মাটি ও সবুজ প্রতিবেশের সুরক্ষা',
            'প্রজন্মের পর প্রজন্ম আস্থার ওপর গড়ে ওঠা সম্পর্ক',
          ],
        },
        {
          id: 'values',
          indexLabel: '০৩',
          title: 'আমাদের মূল্যবোধ',
          summary:
            'সহজ ও মানবিক কিছু নীতি, যা আমাদের প্রতিটি সংলাপ ও মাঠপর্যায়ের কাজকে পথ দেখায়।',
          points: [
            'মানবিক মর্যাদা ও আন্তরিক শ্রদ্ধা',
            'উন্মুক্ততা এবং সম্মিলিত দায়িত্ববোধ',
            'প্রকৃতির প্রতি যত্ন ও সরল কার্যকর পন্থা',
          ],
        },
      ],
    },
    programs: {
      kicker: '০২ · কর্মসূচির রূপরেখা',
      heading: 'আমাদের কর্মক্ষেত্র',
      subtitle:
        'নিচের বিভাগগুলো কেবল উদাহরণ মাত্র—ARPA-এর আনুষ্ঠানিক কর্মসূচি চূড়ান্ত হলে ঠিক এই কাঠামোতে যুক্ত করা যাবে।',
      exploreMore: 'বিস্তারিত দেখুন',
      briefSuffix: 'নমুনা কর্মসূচি পরিচিতি',
      focusAreasHeading: 'সম্ভাব্য কাজের ক্ষেত্রসমূহ',
      items: [
        {
          id: 'education',
          indexLabel: '০১ · নমুনা বিভাগ',
          title: 'শিক্ষা',
          shortDescription:
            'আলো-বাতাসময় গ্রামীণ পাঠকক্ষ, পাড়াভিত্তিক পাঠাগার এবং শিশুদের কৌতূহল জাগিয়ে তোলার সহায়ক দিকনির্দেশনা।',
          fullDescription:
            'এই নমুনা বিভাগে দেখানো হয়েছে কীভাবে ARPA শিক্ষামূলক কাজগুলো উপস্থাপন করতে পারে—যেমন রোদেলা কমিউনিটি শ্রেণিকক্ষ, বই পড়ার আসর এবং স্থানীয় শিক্ষকদের সাথে যৌথভাবে তৈরি পাঠচক্র। অনুমোদিত তথ্য দিয়ে এটি পরিবর্তনযোগ্য।',
          sampleFocusAreas: [
            'পাড়াভিত্তিক পাঠকক্ষ ও সহজলভ্য বইয়ের সংগ্রহ',
            'প্রাথমিক স্তরের শিক্ষার্থীদের আনন্দময় পাঠচর্চা',
            'শিক্ষক বিনিময় ও স্বেচ্ছাসেবক সহায়তা',
          ],
          accentBg: '#E7F3EB',
          image: SITE_IMAGES.programEducation,
          imageAlt:
            'খোলা জানালার পাশে বাঁশ ও ইটের গ্রামীণ শ্রেণিকক্ষে শিক্ষিকার সাথে শিশুদের আনন্দে বই পড়ার দৃশ্য',
          featured: true,
        },
        {
          id: 'environment',
          indexLabel: '০২ · নমুনা বিভাগ',
          title: 'পরিবেশ',
          shortDescription:
            'দেশীয় চারা রোপণের মাধ্যমে নদীতীর রক্ষা, স্বচ্ছ জলাধারের যত্ন এবং জলবায়ু সচেতনতা গড়ে তোলা।',
          fullDescription:
            'এই নমুনা বিভাগটি পরিবেশ ও প্রতিবেশ সুরক্ষার উদ্যোগ তুলে ধরে—যেখানে স্বেচ্ছাসেবকদের অংশগ্রহণে নদীতীরে চারা রোপণ ও স্থানীয় জলাধার রক্ষণাবেক্ষণকে গুরুত্ব দেওয়া হয়।',
          sampleFocusAreas: [
            'নদীতীরবর্তী বৃক্ষরোপণ ও দেশীয় গাছের পরিচর্যা',
            'জলাধার সুরক্ষা ও বৃষ্টির পানি সংরক্ষণ',
            'জলবায়ু সহনশীলতা বিষয়ে স্থানীয় আলোচনা',
          ],
          accentBg: '#DCE9DF',
          image: SITE_IMAGES.programEnvironment,
          imageAlt:
            'কুয়াশাচ্ছন্ন সকালের আলোয় বাংলাদেশের গ্রামীণ নদীতীরে স্বেচ্ছাসেবকদের চারা রোপণের দৃশ্য',
        },
        {
          id: 'community-development',
          indexLabel: '০৩ · নমুনা বিভাগ',
          title: 'সম্প্রদায় উন্নয়ন',
          shortDescription:
            'সম্মিলিত উঠান বাগান, পরিচ্ছন্ন জনপরিসর এবং বাসিন্দাদের নিজস্ব পরিকল্পনায় গড়ে ওঠা স্থানীয় উদ্যোগ।',
          fullDescription:
            'এই নমুনা বিভাগে দেখানো হয়েছে কীভাবে স্থানীয় বাসিন্দাদের নেতৃত্বে পারিবারিক সবজি বাগান, পরিচ্ছন্ন পানির ব্যবস্থা ও যৌথ পরিকল্পনা সভা তুলে ধরা যায়।',
          sampleFocusAreas: [
            'উঠান বাগান ও দেশীয় বীজ বিনিময়',
            'অংশগ্রহণমূলক স্থানীয় মানচিত্র ও পরিকল্পনা',
            'সবার জন্য নিরাপদ সামাজিক মিলনস্থল',
          ],
          accentBg: '#F3E9D5',
          image: SITE_IMAGES.programCommunity,
          imageAlt:
            'রোদেলা গ্রামীণ উঠানে প্রতিবেশী নারী ও পুরুষদের একসাথে সবজি বাগান পরিচর্যার দৃশ্য',
        },
        {
          id: 'social-empowerment',
          indexLabel: '০৪ · নমুনা বিভাগ',
          title: 'সামাজিক ক্ষমতায়ন',
          shortDescription:
            'নারীদের কারুশিল্প ও সমবায় উদ্যোগ, ব্যবহারিক দক্ষতা প্রশিক্ষণ এবং সম্মানজনক জীবিকার পথ তৈরি।',
          fullDescription:
            'এই নমুনা বিভাগে নারী-নেতৃত্বাধীন পাট ও তাঁতশিল্পের সমবায় উদ্যোগের পাশাপাশি তরুণদের ব্যবহারিক ও ডিজিটাল দক্ষতা অর্জনের উদাহরণ রাখা হয়েছে।',
          sampleFocusAreas: [
            'নারী কারুশিল্পী ও সমবায় উদ্যোগের সহায়তা',
            'তরুণদের ব্যবহারিক ও ডিজিটাল দক্ষতা প্রশিক্ষণ',
            'ন্যায্য বাজার সংযোগ ও পারস্পরিক নেটওয়ার্ক',
          ],
          accentBg: '#E2EDF5',
          image: SITE_IMAGES.programEmpowerment,
          imageAlt:
            'আলোকিত কর্মশালায় পাটের ঝুড়ি ও হস্তশিল্প বুননে ব্যস্ত বাংলাদেশের নারী কারুশিল্পীরা',
        },
      ],
    },
    treePlantation: {
      kicker: '০৩ · বৃক্ষরোপণ',
      heading: 'সবুজ আগামীর পথে।',
      description:
        'সবুজ ভবিষ্যৎ গড়ার লক্ষ্যে আমাদের বৃক্ষরোপণ প্ল্যাটফর্ম, উদ্যোগ ও কার্যক্রম সম্পর্কে জানুন।',
      secondaryNote:
        'ARPA-এর নির্ধারিত বৃক্ষরোপণ ওয়েব প্ল্যাটফর্মের সাথে সরাসরি সংযুক্ত।',
      ctaLabel: 'বৃক্ষরোপণ প্ল্যাটফর্ম দেখুন',
      pageLinkLabel: 'প্ল্যাটফর্ম পাতা দেখুন',
      imageAlt:
        'সকালের রোদে বাঁশের খাঁচায় ঘেরা একটি সতেজ চারার গোড়ায় পানি দিচ্ছেন একজন বাংলাদেশি স্বেচ্ছাসেবক',
      imageCaption:
        'রোপণের পর নিয়মিত যত্ন—গ্রামীণ উঠানে একটি তরুণ চারাগাছে পানি ও সুরক্ষা প্রদান।',
    },
    treePlantationPage: {
      kicker: 'ARPA উদ্যোগ · /tree-plantation',
      heading: 'বৃক্ষরোপণ',
      description:
        'সবুজ ভবিষ্যৎ গড়ার লক্ষ্যে আমাদের বৃক্ষরোপণ প্ল্যাটফর্ম, উদ্যোগ ও কার্যক্রম সম্পর্কে জানুন।',
      backHome: 'ARPA-তে ফিরে যান',
      openExternalLabel: 'বৃক্ষরোপণ প্ল্যাটফর্ম দেখুন',
      iframeTitle: 'ARPA বৃক্ষরোপণ প্ল্যাটফর্ম',
      sourceLabel: 'সংযুক্ত প্ল্যাটফর্ম',
      fallbackNote:
        'আপনার ব্রাউজারে এমবেড করা পাতা দেখা না গেলে নতুন ট্যাবে মূল বৃক্ষরোপণ প্ল্যাটফর্মটি খুলুন।',
    },
    impact: {
      kicker: '০৪ · আমাদের প্রভাব',
      heading: 'ছোট উদ্যোগ, অর্থবহ পরিবর্তন।',
      statement:
        'প্রকৃত পরিবর্তন কখনোই শব্দ করে আসে না। এটি গড়ে ওঠে প্রতিদিন—নীরব শ্রেণিকক্ষে, ছায়াঘেরা উঠানে এবং মানুষের একসাথে এগিয়ে আসার সিদ্ধান্তে।',
      subtitle:
        'নিচের সংখ্যাগুলো কেবল সম্পাদনাযোগ্য নমুনা; ARPA-এর যাচাইকৃত তথ্য প্রকাশিত হলে এখানে যুক্ত হবে।',
      portraitAlt:
        'উঠান বাগানে হাতে একটি সবুজ চারাগাছ ও নোটবুক নিয়ে হাসিমুখে দাঁড়িয়ে থাকা একজন বাংলাদেশি স্বেচ্ছাসেবক',
      portraitCaption: 'মাঠপর্যায়ের স্বেচ্ছাসেবক ও চারা পরিচর্যা · নমুনা চিত্র',
      stats: [
        {
          id: 'communities',
          label: 'সম্পৃক্ত জনগোষ্ঠী',
          value: 24,
          suffix: '+',
          note: 'নমুনা সংখ্যা',
        },
        {
          id: 'programs',
          label: 'সম্পন্ন কর্মসূচি',
          value: 18,
          suffix: '',
          note: 'নমুনা সংখ্যা',
        },
        {
          id: 'volunteers',
          label: 'স্বেচ্ছাসেবক',
          value: 140,
          suffix: '+',
          note: 'নমুনা সংখ্যা',
        },
        {
          id: 'people',
          label: 'সম্পৃক্ত মানুষ',
          value: 3200,
          suffix: '+',
          note: 'নমুনা সংখ্যা',
        },
      ],
    },
    activities: {
      kicker: '০৫ · আমাদের কার্যক্রম',
      heading: 'আমাদের কার্যক্রম',
      featuredSubheading: 'বিশেষ প্রকল্পসমূহ',
      subtitle:
        'মাঠপর্যায়ের নমুনা প্রকল্পগুলোর একটি ভিজ্যুয়াল প্রতিবেদন। ARPA-এর নিশ্চিতকৃত তথ্য দিয়ে প্রতিটি বিবরণ হালনাগাদ করা যাবে।',
      viewDetails: 'বিস্তারিত দেখুন',
      items: [
        {
          id: 'clean-water-courtyard',
          title: 'নিরাপদ পানির চত্বর ও সম্মিলিত পরিচর্যা',
          category: 'সম্প্রদায় উন্নয়ন',
          dateLabel: 'নমুনা মাঠ প্রতিবেদন · চলমান কাঠামো',
          summary:
            'বাড়ি-ঘরের পাশে পরিচ্ছন্ন ও সুশৃঙ্খল পানির ব্যবস্থা কীভাবে পরিবারের দৈনন্দিন শ্রম কমিয়ে স্বাস্থ্য ও সম্মিলিত যত্নকে সহজ করে তার একটি নমুনা দৃষ্টান্ত।',
          body: [
            'ঘরের কাছে নিরাপদ পানির সহজ প্রাপ্যতা পরিবারের সময় বাঁচায় এবং সামগ্রিক সুস্থতা নিশ্চিত করে। এই নমুনা প্রতিবেদনে প্রতিবেশীদের যৌথ তত্ত্বাবধানে পরিচালিত একটি ইট-বাঁধানো পানি চত্বরের চিত্র তুলে ধরা হয়েছে।',
            'স্থানীয় তত্ত্বাবধায়করা নিয়মিত পরিচ্ছন্নতা ও পানি নিষ্কাশন ব্যবস্থা দেখাশোনা করেন।',
            'বিশেষ দ্রষ্টব্য: ARPA-এর প্রকৃত প্রকল্প প্রতিবেদন ও তারিখ যুক্ত হলে এই নমুনা লেখাটি পরিবর্তন করুন।',
          ],
          image: SITE_IMAGES.activityFeatured,
          imageAlt:
            'নিম ও কলাগাছের ছায়ায় পরিচ্ছন্ন ইটের বাঁধানো পানির চত্বরের পাশে প্রতিবেশীদের মিলনমেলা',
          featured: true,
        },
        {
          id: 'dhaka-youth-skills',
          title: 'তরুণ সংলাপ ও ব্যবহারিক দক্ষতা স্টুডিও',
          category: 'সামাজিক ক্ষমতায়ন',
          dateLabel: 'নমুনা মাঠ প্রতিবেদন · ঢাকা',
          summary:
            'সহপাঠী-ভিত্তিক কর্মশালা, যেখানে তরুণ-তরুণীরা স্থানীয় সমস্যা সমাধান, ডিজিটাল দক্ষতা ও নাগরিক নেতৃত্ব নিয়ে একসাথে কাজ করে।',
          body: [
            'একসাথে বসে ভাবার ও শেখার নিরাপদ পরিবেশ পেলে তরুণরা নতুন সমাধান নিয়ে এগিয়ে আসে। এই নমুনা বিবরণীতে দলগত আলোচনা ও দক্ষতা বিনিময়ের একটি চিত্র রাখা হয়েছে।',
            'src/i18n/translations.ts ফাইল থেকে সহজেই নিশ্চিতকৃত তথ্য দিয়ে প্রতিস্থাপন করা যাবে।',
          ],
          image: SITE_IMAGES.activityYouth,
          imageAlt:
            'ঢাকার একটি উজ্জ্বল কক্ষে কাঠের টেবিল ঘিরে নোটবুক ও ল্যাপটপ নিয়ে হাসিমুখে তরুণদের দলগত কাজ',
        },
        {
          id: 'pavilion-community-forum',
          title: 'উন্মুক্ত শ্রবণ আসর ও যৌথ পরিকল্পনা',
          category: 'সম্প্রদায় সংলাপ',
          dateLabel: 'নমুনা মাঠ প্রতিবেদন · বার্ষিক আসর',
          summary:
            'সবুজের মাঝে উন্মুক্ত পরিসরে প্রবীণ, শিক্ষক ও স্থানীয় সংগঠকদের নিয়ে সম্মিলিত অগ্রাধিকার পর্যালোচনার সংলাপ।',
          body: [
            'যেকোনো উদ্যোগ শুরুর আগে মনোযোগ দিয়ে সবার কথা শোনা পারস্পরিক আস্থা গড়ে তোলে। এই নমুনা বিবরণীতে বার্ষিক সম্প্রদায় সংলাপের একটি মডেল দেখানো হয়েছে।',
            'ARPA-এর আনুষ্ঠানিক কার্যবিবরণী দিয়ে এই অংশটি হালনাগাদ করা যাবে।',
          ],
          image: SITE_IMAGES.activityDialogue,
          imageAlt:
            'সবুজ বাগানে ঘেরা খোলা কাঠের প্যাভিলিয়নে বৃত্তাকারে বসে থাকা মানুষদের শান্ত আলোচনা',
        },
      ],
    },
    gallery: {
      kicker: '০৬ · আমাদের গ্যালারি',
      heading: 'স্মরণীয় কিছু মুহূর্ত',
      subheading:
        'শেখা, একসাথে কাজ করা এবং প্রতিদিনের যত্নের নীরব কিছু আলোকচিত্র। বড় করে দেখতে যেকোনো ছবিতে ক্লিক করুন।',
      clickToExpand: 'ছবিটি দেখুন',
      closeLightbox: 'লাইটবক্স বন্ধ করুন',
      prevImage: 'আগের ছবি',
      nextImage: 'পরের ছবি',
      filterGroupLabel: 'বিষয় অনুযায়ী গ্যালারি সাজান',
      filters: [
        { key: 'All', label: 'সকল' },
        { key: 'Education', label: 'শিক্ষা' },
        { key: 'Community', label: 'সম্প্রদায়' },
        { key: 'Environment', label: 'পরিবেশ' },
        { key: 'Empowerment', label: 'ক্ষমতায়ন' },
      ],
      items: [
        {
          id: 'gal-1',
          title: 'পাহাড়ি স্বচ্ছ জলধারা',
          categoryKey: 'Environment',
          categoryLabel: 'পরিবেশ',
          caption:
            'সকালের হালকা কুয়াশায় ধাপক্ষেতের পাশ দিয়ে বয়ে চলা পরিষ্কার জলধারা।',
          image: SITE_IMAGES.galleryWater,
          aspectClass: 'aspect-[3/4]',
        },
        {
          id: 'gal-2',
          title: 'সকালের পাঠচক্র',
          categoryKey: 'Education',
          categoryLabel: 'শিক্ষা',
          caption:
            'রোদেলা কাঠের টেবিল ঘিরে শিশুদের গল্পের বই পড়ার মুহূর্ত।',
          image: SITE_IMAGES.galleryClassroom,
          aspectClass: 'aspect-[4/3]',
        },
        {
          id: 'gal-3',
          title: 'নদীতীরে বৃক্ষরোপণ',
          categoryKey: 'Environment',
          categoryLabel: 'পরিবেশ',
          caption:
            'বিকেলের সোনালি আলোয় নদীতীরে স্বেচ্ছাসেবকদের চারা রোপণ।',
          image: SITE_IMAGES.galleryRiver,
          aspectClass: 'aspect-[4/3]',
        },
        {
          id: 'gal-4',
          title: 'উঠানে খসড়া পর্যালোচনা',
          categoryKey: 'Community',
          categoryLabel: 'সম্প্রদায়',
          caption:
            'গাছের ছায়ায় নোট ও স্থানীয় নকশা নিয়ে সমন্বয়কদের আলোচনা।',
          image: SITE_IMAGES.galleryCourtyard,
          aspectClass: 'aspect-[4/3]',
        },
        {
          id: 'gal-5',
          title: 'বুনন ও নকশা কর্মশালা',
          categoryKey: 'Empowerment',
          categoryLabel: 'ক্ষমতায়ন',
          caption:
            'হস্তশিল্প ও আধুনিক নকশার সমন্বয়ে কর্মশালায় অংশগ্রহণকারীরা।',
          image: SITE_IMAGES.galleryStudio,
          aspectClass: 'aspect-[4/3]',
        },
        {
          id: 'gal-6',
          title: 'মানচিত্র ঘিরে সংলাপ',
          categoryKey: 'Community',
          categoryLabel: 'সম্প্রদায়',
          caption:
            'একই টেবিলে বসে স্থানীয় মানচিত্র নিয়ে প্রতিবেশীদের মতবিনিময়।',
          image: SITE_IMAGES.galleryTable,
          aspectClass: 'aspect-[4/3]',
        },
        {
          id: 'gal-7',
          title: 'মাঠের খাতা ও সকালের চা',
          categoryKey: 'Community',
          categoryLabel: 'সম্প্রদায়',
          caption:
            'মাঠপরিদর্শনের আগে হাতে লেখা নোট ও মানচিত্রের প্রস্তুতি।',
          image: SITE_IMAGES.galleryDesk,
          aspectClass: 'aspect-[16/9]',
        },
      ],
    },
    news: {
      kicker: '০৭ · প্রকাশনা ও সময়সূচি',
      heading: 'সংবাদ ও ইভেন্ট',
      subtitle:
        'ARPA-এর সম্পাদকীয় সংবাদ ও আসন্ন আয়োজন প্রদর্শনের জন্য নমুনা প্রতিবেদন ও সময়সূচি।',
      latestNewsHeading: 'সাম্প্রতিক সংবাদ',
      upcomingEventsHeading: 'আসন্ন ইভেন্ট',
      readMore: 'আরও পড়ুন',
      items: [
        {
          id: 'news-1',
          kind: 'news',
          date: 'নমুনা তারিখ · সম্পাদকীয় নোট',
          category: 'সাংগঠনিক হালনাগাদ',
          title:
            'স্পষ্টতায় গল্প বলা: বাংলা ও ইংরেজিতে ARPA-এর সম্প্রদায় জার্নাল',
          excerpt:
            'বাংলা ও ইংরেজি—উভয় ভাষায় স্বচ্ছ নথিবদ্ধকরণ কীভাবে স্থানীয় মানুষ, স্বেচ্ছাসেবক ও সহযোগীদের আরও কাছাকাছি আনে।',
          body: [
            'সাবলীল যোগাযোগ একটি খোলামেলা আলাপের মতো। এই নমুনা প্রতিবেদনটি দেখায় কীভাবে ARPA বাংলা ও ইংরেজিতে মাঠপর্যায়ের অভিজ্ঞতা, বার্ষিক পর্যালোচনা ও মানুষের কথা প্রকাশ করতে পারে।',
            'সব তারিখ ও প্রতিবেদন একটি কেন্দ্রীভূত ফাইলে সংরক্ষিত থাকায় যাচাইকৃত খবর প্রকাশ করা সহজ হয়।',
            'নমুনা দ্রষ্টব্য: ARPA-এর আনুষ্ঠানিক ঘোষণা দিয়ে এই লেখাটি প্রতিস্থাপন করুন।',
          ],
          image: SITE_IMAGES.newsFeatured,
          imageAlt:
            'কাঠের বারান্দার টেবিলে হাতে লেখা নোটবুক, মানচিত্র ও মাটির চায়ের কাপ',
          featured: true,
        },
        {
          id: 'news-2',
          kind: 'event',
          date: 'নমুনা তারিখ · আসন্ন ইভেন্ট',
          category: 'সামাজিক সম্মিলন',
          eventMeta: 'উন্মুক্ত পাড়া কর্মশালা · নমুনা',
          title: 'মৌসুমি উঠান বাগান ও জৈব সার কর্মশালা',
          excerpt:
            'প্রতিবেশীদের নিয়ে বীজ, চারা ও বাগান পরিচর্যার ব্যবহারিক জ্ঞান বিনিময়ের একটি নমুনা কর্মশালা।',
          body: [
            'একসাথে চর্চা করলে সবুজ পরিবেশ আরও সমৃদ্ধ হয়। আসন্ন সামাজিক কর্মশালা কীভাবে স্পষ্টভাবে তুলে ধরা যায় তার নমুনা এটি।',
            'অনুষ্ঠানের সময়সূচি চূড়ান্ত হলে প্রকৃত তারিখ ও স্থান যুক্ত করুন।',
          ],
          image: SITE_IMAGES.newsCommunity,
          imageAlt:
            'সকালের আলোয় বাগানের উঁচু বেডে সবজি পরিচর্যায় ব্যস্ত বাসিন্দারা',
        },
        {
          id: 'news-3',
          kind: 'event',
          date: 'নমুনা তারিখ · আসন্ন ইভেন্ট',
          category: 'শিক্ষা ও তারুণ্য',
          eventMeta: 'স্বেচ্ছাসেবী পাঠ সকাল · নমুনা',
          title: 'নবীন পাঠকদের জন্য গ্রন্থাগার পাঠ সকাল',
          excerpt:
            'স্বেচ্ছাসেবক গল্পকার ও পরিবারের সদস্যদের নিয়ে রোদেলা পাঠাগারে একটি শান্ত সকাল।',
          body: [
            'বইয়ের প্রতি ভালোবাসা গড়ে ওঠে আনন্দময় ও স্বাগতপূর্ণ পরিবেশে। আসন্ন শিক্ষামূলক আয়োজন ঘোষণার জন্য এটি একটি নমুনা কার্ড।',
            'ARPA-এর নিশ্চিতকৃত সময়সূচি দিয়ে পরিবর্তনযোগ্য।',
          ],
          image: SITE_IMAGES.newsReading,
          imageAlt:
            'আলোকিত গ্রন্থাগারে কাঠের বইয়ের তাকের পাশে বসে বই পড়ছেন একজন শিক্ষার্থী',
        },
      ],
    },
    getInvolved: {
      kicker: '০৮ · একসাথে যুক্ত হোন',
      heading: 'সবুজ আগামীর অংশীদার হোন।',
      supportingText:
        'স্থানীয়ভাবে স্বেচ্ছাসেবা করা, প্রাতিষ্ঠানিক অংশীদারিত্ব গড়ে তোলা কিংবা পরিবেশের গল্প ভাগ করে নেওয়া—স্বচ্ছ অংশগ্রহণই উদ্যোগকে টেকসই করে।',
      actions: [
        {
          id: 'volunteer',
          title: 'স্বেচ্ছাসেবক হিসেবে যুক্ত হোন',
          description:
            'স্থানীয় চারা পরিচর্যা, কর্মশালা ও সামাজিক শিক্ষার আয়োজনে স্বেচ্ছাসেবা করতে আগ্রহ জানান।',
          buttonLabel: 'স্বেচ্ছাসেবার আগ্রহ জানান',
          statusNote: 'ফ্রন্টএন্ড আগ্রহ ফর্ম',
        },
        {
          id: 'partner',
          title: 'সহযোগী হিসেবে যুক্ত হোন',
          description:
            'বিদ্যালয়, নাগরিক সংগঠন বা স্থানীয় সংস্থা হিসেবে পরিবেশ ও সামাজিক উদ্যোগে যৌথভাবে কাজ করুন।',
          buttonLabel: 'অংশীদারিত্বের আগ্রহ জানান',
          statusNote: 'ফ্রন্টএন্ড আগ্রহ ফর্ম',
        },
        {
          id: 'support',
          title: 'পরিবেশ কার্যক্রমে সহায়তা করুন',
          description:
            'আনুষ্ঠানিক মাধ্যম যুক্ত হলে কীভাবে পরিবেশগত উদ্যোগে পাশে থাকা যায় তা জানতে যোগাযোগ করুন।',
          buttonLabel: 'সহায়তার আগ্রহ জানান',
          statusNote: 'আগ্রহ ফর্ম · লাইভ পেমেন্ট গেটওয়ে নয়',
        },
        {
          id: 'share_story',
          title: 'আপনার বৃক্ষরোপণের গল্প বলুন',
          description:
            'আপনার এলাকার গাছ পরিচর্যা বা সামাজিক উদ্যোগের অভিজ্ঞতা সম্পাদনা দলের কাছে পাঠান।',
          buttonLabel: 'গল্পের নোট পাঠান',
          statusNote: 'ফ্রন্টএন্ড আগ্রহ ফর্ম',
        },
      ],
    },
    contact: {
      kicker: '০৯ · যোগাযোগ করুন',
      heading: 'আপনার কথা শুনতে আমরা আগ্রহী',
      subtitle:
        'স্বেচ্ছাসেবা, বৃক্ষরোপণ উদ্যোগ কিংবা ARPA-এর কার্যক্রম সম্পর্কে জানতে চাইলে পাশের ফর্মের মাধ্যমে বার্তা পাঠান।',
      officeHeading: 'কার্যালয় ও যোগাযোগ মাধ্যম',
      officeNotice:
        'নিচে সম্পাদনাযোগ্য নমুনা তথ্য দেওয়া আছে। ARPA-এর প্রকৃত ঠিকানা, ইমেইল ও ফোন নম্বর দিয়ে এটি পরিবর্তন করুন।',
      addressLabel: 'ঠিকানা (নমুনা)',
      addressLines: [
        'ARPA সমন্বয় কার্যালয় (নমুনা)',
        'বাড়ি / সড়ক ঠিকানা লাইন ১',
        'ঢাকা, বাংলাদেশ (নমুনা অবস্থান)',
      ],
      emailLabel: 'ইমেইল (নমুনা)',
      email: 'contact@arpa-placeholder.org',
      phoneLabel: 'ফোন (নমুনা)',
      phone: '+৮৮০ ১০০০-০০০০০০ (নমুনা)',
      officeHours: 'রবি – বৃহস্পতি · সকাল ০৯:৩০ – বিকাল ০৫:৩০ (নমুনা সময়)',
      socialLabel: 'সামাজিক যোগাযোগ মাধ্যম (নমুনা)',
      socialLinks: [
        { label: 'লিঙ্কডইন', href: '#contact' },
        { label: 'ফেসবুক', href: '#contact' },
        { label: 'ইনস্টাগ্রাম', href: '#contact' },
      ],
      form: {
        nameLabel: 'আপনার নাম',
        namePlaceholder: 'আপনার পূর্ণ নাম লিখুন',
        emailLabel: 'আপনার ইমেইল',
        emailPlaceholder: 'you@example.org',
        subjectLabel: 'বিষয়',
        subjectPlaceholder: 'কোন বিষয়ে কথা বলতে চান?',
        messageLabel: 'আপনার বার্তা',
        messagePlaceholder: 'আপনার বার্তা এখানে লিখুন...',
        demoNotice:
          'ফ্রন্টএন্ড প্রদর্শনী ফর্ম · বার্তাগুলো কেবল ব্রাউজারে যাচাই করা হয়, লাইভ সার্ভারে পাঠানো হয় না।',
        submitButton: 'বার্তা পাঠান',
        errors: {
          name: 'অনুগ্রহ করে আপনার নাম লিখুন (কমপক্ষে ২ অক্ষর)।',
          email: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।',
          subject: 'অনুগ্রহ করে সংক্ষিপ্ত একটি বিষয় লিখুন (কমপক্ষে ৩ অক্ষর)।',
          message: 'অনুগ্রহ করে কমপক্ষে ১০ অক্ষরের একটি বার্তা লিখুন।',
        },
        success: {
          heading: 'বার্তা যাচাই সম্পন্ন হয়েছে (ফ্রন্টএন্ড প্রদর্শনী)',
          messagePrefix: 'ধন্যবাদ,',
          messageBody:
            'এই ব্রাউজার প্রদর্শনীতে আপনার বার্তাটি সঠিকভাবে যাচাই হয়েছে। ARPA-এর মেইল সার্ভার যুক্ত করা হলে বার্তা সরাসরি দলের কাছে পৌঁছে যাবে।',
          subjectPrefix: 'বিষয়:',
          replyEmailPrefix: 'উত্তরের ইমেইল:',
          resetButton: 'আরেকটি বার্তা লিখুন',
        },
      },
    },
    footer: {
      intro:
        'অন্তর্ভুক্তিমূলক শিক্ষা, পরিবেশের যত্ন এবং মানবিক মর্যাদা বিকাশে সম্প্রদায়ের সাথে আন্তরিকভাবে কাজ করে ARPA।',
      quickLinksHeading: 'নেভিগেশন',
      programsHeading: 'নমুনা কর্মক্ষেত্র',
      contactHeading: 'যোগাযোগের তথ্য',
      copyright: `© ২০২৬ ARPA। সর্বস্বত্ব সংরক্ষিত। সম্পাদনাযোগ্য প্রাতিষ্ঠানিক ওয়েবসাইট।`,
      designNote: 'দ্বিভাষিক সংস্করণ · বাংলা ও ইংরেজি',
    },
    modals: {
      close: 'বন্ধ করুন',
      closeAria: 'পপ-আপ বন্ধ করুন',
      getInvolvedAction: 'ARPA-এর সাথে যুক্ত হোন',
      getInvolvedModal: {
        title: 'ARPA-এর সাথে যুক্ত হোন',
        pathwayLabel: 'কীভাবে যুক্ত হতে চান তা নির্বাচন করুন',
        pathways: [
          {
            id: 'Volunteer',
            label: 'স্বেচ্ছাসেবক',
            description:
              'স্থানীয় বৃক্ষরোপণ ও সামাজিক শিক্ষার আয়োজনে আপনার সময়, অভিজ্ঞতা বা যত্ন নিয়ে পাশে থাকুন।',
          },
          {
            id: 'Partner',
            label: 'সহযোগী সংস্থা',
            description:
              'বিদ্যালয়, নাগরিক সংগঠন বা অলাভজনক সংস্থা হিসেবে যৌথ উদ্যোগে যুক্ত হতে যোগাযোগ করুন।',
          },
          {
            id: 'Support',
            label: 'সহায়তা',
            description:
              'ARPA-এর পরিবেশ ও সম্প্রদায়ভিত্তিক কাজে সহায়তা করার আগ্রহ জানান। অনুমোদিত মাধ্যমের জন্য ব্যাকএন্ড প্রয়োজন।',
          },
          {
            id: 'Story',
            label: 'গল্প পাঠান',
            description:
              'আপনার এলাকার বৃক্ষরোপণ বা পরিচর্যার অভিজ্ঞতা ও ভাবনা আমাদের সম্পাদনা দলের সাথে ভাগ করুন।',
          },
        ],
        nameLabel: 'আপনার নাম',
        namePlaceholder: 'আপনার পূর্ণ নাম লিখুন',
        emailLabel: 'আপনার ইমেইল',
        emailPlaceholder: 'you@example.org',
        noteLabel: 'সংক্ষিপ্ত নোট (ঐচ্ছিক)',
        notePlaceholder: 'আপনার বার্তা বা বৃক্ষরোপণের গল্প লিখুন...',
        demoTag: 'কেবল ফ্রন্টএন্ড প্রদর্শনী',
        submitButton: 'আগ্রহ জমা দিন',
        errorName: 'অনুগ্রহ করে আপনার নাম লিখুন (কমপক্ষে ২ অক্ষর)।',
        errorEmail: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।',
        successHeading: 'আগ্রহ সংরক্ষিত হয়েছে (ফ্রন্টএন্ড প্রদর্শনী)',
        successBody: (name, pathwayLabel) =>
          `ধন্যবাদ, ${name}। "${pathwayLabel}" হিসেবে আপনার আগ্রহ ব্রাউজারে যাচাই করা হয়েছে। সরাসরি আবেদন গ্রহণের আগে ARPA-এর আনুষ্ঠানিক ব্যাকএন্ড যুক্ত করতে হবে।`,
        doneButton: 'সম্পন্ন',
      },
    },
  },
};
