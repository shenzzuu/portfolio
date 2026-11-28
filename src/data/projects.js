export const projectsData = [
  {
    id: 'planprep',
    title: 'PlanPrep',
    labels: ['Final Year Project (FYP)'],
    description: 'Personalized meal planning mobile application with real-time sync.',
    longDescription: 'PlanPrep is a mobile app designed to take the guesswork out of meal prep. It syncs user preferences with a cloud database to generate weekly meal plans, complete with automated grocery lists and step-by-step recipes.',
    features: [
      'Cross-platform mobile application built with Java.',
      'Real-time cloud synchronization using Firebase.',
      'Automated grocery list generation based on selected meals.'
    ],
    tech: ['Java', 'Firebase', 'REST API'],
    type: 'featured',
    isMobile: true,
    image: '/planprep-main.jpg',
    apkUrl: 'https://drive.google.com/uc?export=download&id=1RkeRfmCrgmo9zM0GH6-yI8yYGLdEt6j5',
    screenshots: ['/planprep-ss1.jpg', '/planprep-ss2.jpg', '/planprep-ss3.jpg'],
    codeUrl: 'https://github.com/shenzzuu/PlanPrep-Mobile-App'
  },
  {
    id: 'esports-club',
    title: 'E-Sports Club Management',
    labels: ['Academic', 'Group Project'],
    description: 'A web-based club management system with admin dashboard and CRUD features.',
    longDescription: 'A robust web application designed to manage an E-Sports club. It handles user registration, member subscriptions, merchandise sales, and features a comprehensive administrative dashboard for overseeing operations.',
    features: [
      'Full administrative dashboard for managing users and products.',
      'Secure payment processing integration with Stripe API.',
      'Database migration capabilities from PostgreSQL to SQLite.'
    ],
    tech: ['PHP', 'PostgreSQL', 'Stripe API'],
    type: 'featured',
    image: '/esports-main.png',
    screenshots: ['/esports-ss1.png', '/esports-ss2.png', '/esports-ss3.png'],
    liveUrl: 'https://mlbbclub.onrender.com',
    codeUrl: 'https://github.com/shenzzuu/Esports-Club-Management-System'
  },
  {
    id: 'kuyra-donation-system',
    title: 'Kuyra Donation Management',
    labels: ['Personal Project'],
    description: 'Real-time stream donation intake, fair player queue orchestration, OBS overlays, and OCR match tracking.',
    longDescription: 'Kuyra is an end-to-end real-time operations desk for live gaming streamers running Mabar (play-with-viewers) sessions and Comment Album requests. It replaces manual spreadsheets with automated SociaBuzz webhook intake, multi-currency FX conversion, an append-only credit ledger, customizable OBS overlays, and persistent browser OCR match tracking.',
    features: [
      'Automated SociaBuzz webhook intake with idempotency protection and 14-currency FX conversion.',
      'Fair Mabar queue orchestration backed by an append-only credit ledger and Comment Album fulfillment.',
      'Customizable transparent OBS Studio overlays with optional profanity and scam message filtering.',
      'Cross-page browser OCR (Tesseract.js) for live match result and donation alert detection.'
    ],
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    type: 'featured',
    image: '/kuyra-main.png',
    screenshots: ['/kuyra-ss1.png', '/kuyra-ss2.png', '/kuyra-ss3.png'],
    liveUrl: 'https://kuyra.onrender.com/',
    codeUrl: 'https://github.com/shenzzuu/donation-management-system'
  }
];
