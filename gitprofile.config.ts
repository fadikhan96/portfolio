const CONFIG = {
  github: {
    username: 'fadikhan96',
  },

  base: '/portfolio/',

  profile: {
    name: 'Fahad Amin',
    bio: 'Team Lead / Senior Mobile Engineer',
    location: 'Islamabad, Pakistan',
    company: 'Global Financial Media (Mubasher)',
  },

  summary:
    'Mobile engineering team lead with 6 years of experience across Flutter, Android and iOS, including fintech, payments and trading products at PaySky and Mubasher. I lead a team of five and own Tadawuly production releases to Google Play and the App Store (about 75,000 Android users over 90 days, per Crashlytics), and I set the V3 design-system standard.\n\nMy work covers real-time market data over WebSocket and Socket.IO, trading and brokerage flows, crash triage and performance profiling, and AI product features such as streaming chat and a live voice assistant over WebRTC. I also build the engineering standards around that work: guard tests, PR check scripts, project rulebooks and custom Claude skills, with a failing-first test for every fix.',

  projects: {
    github: {
      display: false,
      header: 'GitHub Projects',
      mode: 'automatic',
      automatic: {
        sortBy: 'updated',
        limit: 6,
        exclude: {
          forks: true,
          projects: [],
        },
      },
      manual: {
        projects: [],
      },
    },
    external: {
      header: 'Featured Products and Apps',
      projects: [
        {
          title: 'Tadawuly / Mubasher Info',
          description:
            'Market-data app for Saudi and Egyptian markets: market overview, company profiles, announcements, watchlists and portfolio insights. I own production releases on Google Play and the App Store and set the V3 design-system standard.',
          imageUrl:
            'https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/29/8d/9a/298d9a32-6d5a-0826-8346-7b3d15b80de5/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg',
          link: 'https://apps.apple.com/app/id6472443851',
        },
        {
          title: 'EasyTrade - Market Contest',
          description:
            'Stock-prediction game for Middle East markets, built with Cubit and Freezed. I owned and led the app, including the Shaheen AI chat with streaming steps, history and speech-to-text, news and referral link capture.',
          imageUrl:
            'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c4/73/11/c47311c2-0816-6b0f-aaa6-e2e0e0f69c8f/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg',
          link: 'https://apps.apple.com/app/id6756714559',
        },
        {
          title: 'Mubasher Capital',
          description:
            'Bahrain brokerage app. I am leading the rebuild of the WebView-based app as one Flutter codebase with iOS support: portfolio, order amend and cancel, times and sales, deposit, withdrawal and currency conversion, on Cubit, get_it and go_router. Currently in QA.',
          imageUrl:
            'https://play-lh.googleusercontent.com/B6W85o-5YNUI6fEmXZ1oXCTlrekjVP6ENS6gYiyoeZ60fPtGmOyTAdNp8a-gPe1Yo_fH7PDqAbv12qdKpO1P6A=s512',
          link: 'https://play.google.com/store/apps/details?id=com.mfs.mtrade',
        },
        {
          title: 'mTrade - Mubasher: Trade & Invest',
          description:
            'Trading app for Middle East markets. I contributed TradingView charts, market depth, watchlists, T+0 margin requests and single sign-on deep-link login.',
          imageUrl:
            'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/57/a0/57/57a057a5-8f06-b94b-ada1-5044488925bd/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg',
          link: 'https://apps.apple.com/app/id1529304774',
        },
        {
          title: 'Yalla Super App',
          description:
            'Super app combining payments, bills, shopping, pharmacy, transport, vouchers and rewards. I developed the wallet and payment modules (transfers by email, mobile number, QR code, nickname and card number, bill payment and top-up) and the Mall, Pharmacy, Transport, Gift Vouchers, Offers and Points features.',
          imageUrl:
            'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/cf/7c/3a/cf7c3aee-f978-135f-7615-3f9b52be50bd/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg',
          link: 'https://apps.apple.com/eg/app/id1568187345',
        },
        {
          title: 'Yalla Super Mall',
          description:
            'Marketplace and store-builder platform in the Yalla ecosystem, built as an embedded module and a standalone Flutter SDK with modular integration and backend-driven promotions, banners and content.',
          imageUrl: '/portfolio/yalla-mall.png',
          link: 'https://yallasupermall.com',
        },
        {
          title: 'AdvoLocate',
          description:
            'Legal-aid marketplace that connects users with verified lawyers through a reliable onboarding and discovery flow.',
          imageUrl:
            'https://play-lh.googleusercontent.com/MdeNa8NiIY6NY1fmGSKp2T59G4ArTfZf4DRdveMCQYu44YYx6Vvd1pupXmoQlRsagAMf=w480-h960-rw',
          link: 'https://play.google.com/store/apps/details?id=com.advolocate',
        },
        {
          title: 'ELBC News',
          description:
            'News and media streaming app for Liberia Broadcasting System with smooth content delivery and update workflows.',
          imageUrl:
            'https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/68/e8/80/68e880b3-a0f5-7a76-0f86-5aed7573c170/AppIcon-0-0-1x_U007emarketing-0-0-0-10-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/460x0w.webp',
          link: 'https://apps.apple.com/pk/app/elbc-news/id6444584622',
        },
        {
          title: 'Xoom Academy',
          description:
            'E-learning mobile platform for medical lectures. I upgraded the Flutter application, resolved critical bugs and implemented payment and learning features across Android and iOS.',
          imageUrl:
            'https://play-lh.googleusercontent.com/AR1h2Rydh6QWlD8l6Ai9iz890yyCzE3jvlYdxIfJOoTbHM-zcm8Go_rqX0WP4OwWSQ=s96-rw',
          link: 'https://play.google.com/store/apps/details?id=com.xoomm.academy&hl=en',
        },
        {
          title: 'Wager - Social Bets',
          description:
            'Social betting app with custom rules, participant management, proofs and outcomes built for clear user flows.',
          imageUrl:
            'https://play-lh.googleusercontent.com/OhiZ12Wpl60EeDklZfzRr9gb10A-uM8-6FGuLizD6wXOp-3vrcw7jcwBI9RHvCsL2JI=w480-h960-rw',
          link: 'https://play.google.com/store/apps/details?id=com.anursidae.wager&hl=en_ZA',
        },
      ],
    },
  },

  seo: {
    title: 'Fahad Amin - Team Lead | Senior Mobile Engineer',
    description:
      'Fahad Amin is a mobile engineering team lead with 6 years of experience building fintech, payments and trading apps across Flutter, Android and iOS, including Tadawuly, EasyTrade, mTrade and Yalla Super App.',
    imageURL: 'https://avatars.githubusercontent.com/u/27143233?v=4',
    keywords: [
      'Fahad Amin',
      'Fahad Amin Flutter Developer',
      'Mobile Engineering Team Lead',
      'Senior Mobile Engineer',
      'iOS Developer',
      'Android Developer',
      'Flutter Developer',
      'Flutter Developer Pakistan',
      'Dart Developer',
      'Fintech Mobile Developer',
      'Trading App Developer',
      'Cross Platform App Developer',
      'Flutter Bloc Cubit',
      'Flutter Portfolio',
    ],
    siteUrl: 'https://fadikhan96.github.io/portfolio/',
    author: 'Fahad Amin',
    jobTitle: 'Team Lead / Senior Mobile Engineer',
    location: 'Islamabad, Pakistan',
  },

  social: {
    linkedin: 'fahad-amin-43916b135',
    twitter: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: 'fadikhan1931',
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '',
    skype: '',
    telegram: '',
    website: 'https://www.linkedin.com/in/fahad-amin-43916b135/',
    phone: '+923315700545',
    email: 'fahadamin1234@gmail.com',
  },

  resume: {
    fileUrl: 'https://fadikhan96.github.io/portfolio/Fahad_Amin_Resume.pdf',
  },

  skills: [
    'Flutter',
    'Dart',
    'Android',
    'iOS',
    'Cross-Platform Mobile Development',
    'Cubit (BLoC)',
    'Riverpod',
    'Provider',
    'GetX',
    'Freezed',
    'Clean Architecture',
    'MVVM',
    'Modular Architecture',
    'Dependency Injection (get_it)',
    'go_router',
    'WebView-to-Flutter Migration',
    'REST APIs',
    'WebSocket',
    'Socket.IO',
    'WebRTC',
    'Real-Time Market Data',
    'Push Notifications',
    'Deep Linking',
    'Request Caching and Rate Limiting',
    'Performance Profiling (Raster Time, saveLayer)',
    'App Size Reduction',
    'Unit and Widget Testing',
    'Firebase Crashlytics',
    'CI/CD (GitHub Actions, Fastlane)',
    'Feature Flags',
    'TestFlight and Firebase App Distribution',
    'Play Store and App Store Releases',
    'Claude Code and Codex',
    'Custom Claude Skills and Project Rulebooks',
    'Trading Platforms and Brokerage',
    'Order Management and Portfolio',
    'TradingView Charts',
    'Payments and Digital Wallets',
    'Secure Storage (Keychain)',
    'Localization and RTL (Arabic and English)',
    'Team Leadership',
    'Code Review and Mentoring',
    'Git',
    'Bitbucket',
    'Jira',
    'Firebase',
  ],

  experiences: [
    {
      company: 'Global Financial Media (Mubasher)',
      position: 'Team Lead / Senior Mobile Engineer',
      from: 'Jul 2025',
      to: 'Present',
      companyLink: 'https://www.globalfinancialmedia.com/',
    },
    {
      company: 'PaySky',
      position: 'Flutter Developer',
      from: 'Aug 2023',
      to: 'Jul 2025',
      companyLink: 'https://paysky.io/',
    },
    {
      company: 'Xoom Academy',
      position: 'Flutter Developer (Remote)',
      from: 'Jan 2022',
      to: 'Aug 2023',
      companyLink:
        'https://www.linkedin.com/company/xoomacademy/?originalSubdomain=uk',
    },
    {
      company: 'Codebreaker Technologies',
      position: 'Junior Flutter Developer',
      from: 'Mar 2021',
      to: 'Jan 2022',
      companyLink: 'https://codebreakerstech.com/',
    },
  ],

  certifications: [
    {
      name: 'Certificate of Appreciation',
      body: 'Service to IT Industry Readiness BootCamp - Techlift',
      year: 'Sep 2022',
      link: 'https://techlift.pk',
    },
  ],

  educations: [
    {
      institution: 'COMSATS University Islamabad, Abbottabad Campus',
      degree: 'Bachelor of Software Engineering',
      from: '2016',
      to: '2020',
    },
  ],

  publications: [],

  blog: {
    source: 'dev',
    username: '',
    limit: 3,
  },

  googleAnalytics: {
    id: '',
  },

  hotjar: {
    id: '',
    snippetVersion: 6,
  },

  themeConfig: {
    defaultTheme: 'corporate',
    disableSwitch: false,
    respectPrefersColorScheme: false,
    displayAvatarRing: true,
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'procyon',
    ],
    customTheme: {
      primary: '#0d6e6e',
      secondary: '#1f4c7a',
      accent: '#d97706',
      neutral: '#1f2937',
      'base-100': '#f8fafc',
      '--rounded-box': '1rem',
      '--rounded-btn': '0.75rem',
    },
  },

  footer: '',

  enablePWA: true,
};

export default CONFIG;
