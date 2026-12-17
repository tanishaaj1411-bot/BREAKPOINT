/**
 * ============================================================================
 * BREAKPOINT HACKATHON — CENTRAL EVENT CONFIGURATION
 * ============================================================================
 * Edit any detail below and refresh the page — all sections update
 * automatically. No build step or HTML/CSS edits required.
 */

window.HACKATHON_CONFIG = {
  // ── Core Event Details ────────────────────────────────────────────────────
  eventName: "BreakPoint",
  taglineLine1: "Ignite. Innovate.",
  taglineLine2: "Deploy.",
  organizer: "MBM UNIVERSITY",
  format: "48 Hour College Level Hackathon",
  date: "14 FEB 2027",
  venue: "MBM University Campus, Jodhpur",
  prizePool: "₹300000",
  fee: "799",
  teamSizeLabel: "team of 4",

  // ── Supabase Backend Config ───────────────────────────────────────────────
  // Public project URL & publishable key (safe for browser use with RLS).
  supabase: {
    url: "https://ehssaitbjqherpteqyyc.supabase.co",
    publishableKey: "sb_publishable_srbMX-E9Q9hBe3aetzHTIg_WWro8sPU"
  },

  // Paste an external URL here ONLY if you want to bypass the built-in
  // Supabase registration form modal. Leave empty ("") to use Supabase.
  registrationUrl: "",

  // Hero bullets (automatically reflects above values, or customize freely)
  heroBullets: [
    "48 Hour College Level Hackathon",
    "₹300000 Prize Pool",
    "Organized by MBM UNIVERSITY"
  ],

  // ── Navigation Links ──────────────────────────────────────────────────────
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Themes", href: "#tracks" },
    { label: "Prizes", href: "#prizes" },
    { label: "Gallery", href: "#gallery" }
  ],

  // ── 1. Hackathon Tracks ───────────────────────────────────────────────────
  tracksSection: {
    eyebrow: "THEMES & DOMAINS",
    title: "Hackathon Tracks",
    subtitle: "Pick a problem domain, form your squad of four, and ship something remarkable in 48 hours."
  },
  tracks: [
    {
      icon: "brain",
      tag: "TRACK 01",
      title: "AI & Machine Learning",
      description:
        "Build intelligent applications, LLM agents, computer vision tools, or predictive models that solve real campus and industry bottlenecks."
    },
    {
      icon: "shield",
      tag: "TRACK 02",
      title: "Web3 & FinTech",
      description:
        "Design secure payment rails, decentralized identity systems, smart-contract utilities, and accessible personal finance tools."
    },
    {
      icon: "leaf",
      tag: "TRACK 03",
      title: "GreenTech & Sustainability",
      description:
        "Engineer climate-smart software or IoT prototypes focused on clean energy, water conservation, smart campuses, and waste reduction."
    },
    {
      icon: "sparkles",
      tag: "TRACK 04",
      title: "Open Innovation",
      description:
        "Have a bold idea in ed-tech, healthtech, developer tooling, or civic tech? Bring any stack and build without boundaries."
    }
  ],

  // ── 2. Event Timeline ─────────────────────────────────────────────────────
  timelineSection: {
    eyebrow: "SCHEDULE",
    title: "Event Timeline",
    subtitle: "Five key milestones from registration to the grand finale on campus."
  },
  timeline: [
    {
      phase: "01",
      stage: "Registration",
      time: "Up to 10 Feb 2027",
      title: "Team Registration & Shortlisting",
      description:
        "Register your team of 4 online (₹799/team). Submit your preferred track and receive confirmation passes via email."
    },
    {
      phase: "02",
      stage: "Opening",
      time: "14 Feb 2027 • 09:00 AM",
      title: "Check-in & Opening Ceremony",
      description:
        "On-campus check-in at MBM University, welcome keynote, sponsor problem statements reveal, and team workspace allocation."
    },
    {
      phase: "03",
      stage: "Coding",
      time: "14 Feb – 16 Feb 2027",
      title: "48-Hour Non-Stop Build Sprint",
      description:
        "Code, prototype, and iterate with round-the-clock mentor check-ins, midnight coffee runs, and mid-way checkpoint reviews."
    },
    {
      phase: "04",
      stage: "Judging",
      time: "16 Feb 2027 • 10:00 AM",
      title: "Live Demos & Jury Evaluation",
      description:
        "Present working prototypes and pitch decks to industry engineers and faculty judges across innovation, design, and impact."
    },
    {
      phase: "05",
      stage: "Results",
      time: "16 Feb 2027 • 04:00 PM",
      title: "Results & Prize Distribution",
      description:
        "Closing showcase, winner announcements from the ₹300000 prize pool, special track awards, and certificates."
    }
  ],

  // ── 3. Prizes ─────────────────────────────────────────────────────────────
  prizesSection: {
    eyebrow: "REWARDS",
    title: "Prizes & Perks",
    subtitle: "Compete for a total prize pool of ₹300000 along with goodies, mentorship, and certificates."
  },
  prizes: [
    {
      rank: "2nd",
      label: "First Runner-Up",
      amount: "₹1,00,000",
      featured: false,
      perks: [
        "Cash Prize of ₹1,00,000",
        "Runner-Up Trophy & Certificates",
        "Exclusive BreakPoint Swag Kit",
        "Industry Mentorship Credits"
      ]
    },
    {
      rank: "1st",
      label: "Grand Winner",
      amount: "₹1,50,000",
      featured: true,
      badge: "GRAND PRIZE",
      perks: [
        "Cash Prize of ₹1,50,000",
        "BreakPoint Champion Trophy",
        "Fast-Track Internship Interviews",
        "Pro Dev Kits & Winner Merchandise"
      ]
    },
    {
      rank: "3rd",
      label: "Second Runner-Up",
      amount: "₹50,000",
      featured: false,
      perks: [
        "Cash Prize of ₹50,000",
        "2nd Runner-Up Trophy & Certificates",
        "Exclusive BreakPoint Swag Kit",
        "Cloud & API Platform Credits"
      ]
    }
  ],

  // ── 4. Gallery ────────────────────────────────────────────────────────────
  // Replace `imageUrl` with any local path (e.g. "assets/photo1.jpg") or URL
  // to swap out the built-in stylized placeholders.
  gallerySection: {
    eyebrow: "MOMENTS",
    title: "Hackathon Gallery",
    subtitle: "A glimpse into late-night debugging, whiteboard sprints, and demo day energy at MBM."
  },
  gallery: [
    {
      title: "Opening Keynote & Kickoff",
      caption: "Auditorium packed with student builders",
      tag: "DAY 01",
      theme: "keynote",
      imageUrl: ""
    },
    {
      title: "Midnight Code Sprint",
      caption: "48 hours of shipping, debugging & coffee",
      tag: "HACK ZONE",
      theme: "sprint",
      imageUrl: ""
    },
    {
      title: "Mentor Office Hours",
      caption: "1-on-1 architecture & pitch feedback",
      tag: "MENTORSHIP",
      theme: "mentor",
      imageUrl: ""
    },
    {
      title: "Hardware & UI Prototyping",
      caption: "Designers & engineers building side by side",
      tag: "BUILD LAB",
      theme: "design",
      imageUrl: ""
    },
    {
      title: "Live Demo Presentations",
      caption: "Teams pitching working products to the jury",
      tag: "DEMO DAY",
      theme: "demo",
      imageUrl: ""
    },
    {
      title: "Champions Podium",
      caption: "Celebrating bold ideas & winning teams",
      tag: "FINALE",
      theme: "podium",
      imageUrl: ""
    }
  ],

  // ── 5. FAQ ────────────────────────────────────────────────────────────────
  faqSection: {
    eyebrow: "GOT QUESTIONS?",
    title: "Frequently Asked Questions",
    subtitle: "Everything you need to know about eligibility, team size, fees, food, and stay."
  },
  faqs: [
    {
      question: "Who is eligible to participate in BreakPoint?",
      answer:
        "BreakPoint is a college-level hackathon open to all undergraduate and postgraduate students from any recognized university or college. Please carry a valid student ID card during on-campus check-in."
    },
    {
      question: "What is the required team size?",
      answer:
        "Each team must consist of 4 members. Cross-branch and cross-year teams are welcome! Make sure all four team members are listed during registration."
    },
    {
      question: "What is the registration fee and what does it cover?",
      answer:
        "The registration fee is ₹799 per team of 4 (under ₹200 per member). It covers 48-hour venue access, high-speed Wi-Fi, power backup, all scheduled meals and snacks, mentor sessions, swag, and participation certificates."
    },
    {
      question: "Will food and refreshments be provided during the 48 hours?",
      answer:
        "Yes! All shortlisted teams receive meals (breakfast, lunch, and dinner) along with midnight snacks, tea, and coffee throughout the 48-hour hackathon."
    },
    {
      question: "Are stay and rest arrangements available on campus?",
      answer:
        "Yes, dedicated supervised rest zones and basic overnight accommodation facilities will be arranged on campus at MBM University for participants during the 48-hour duration."
    },
    {
      question: "What should we bring to the hackathon?",
      answer:
        "Bring your laptops, chargers, extension cords, any hardware components required for your prototype, your college ID card, and a valid government photo ID."
    }
  ],

  // ── 5b. Inquiries Form ────────────────────────────────────────────────────
  inquirySection: {
    eyebrow: "INQUIRIES",
    title: "Send Us an Inquiry",
    subtitle: "Need help with registration, sponsorships, or campus stay? Drop us a message and our team will respond shortly."
  },

  // ── 6. Footer / Contact & Address ─────────────────────────────────────────
  footer: {
    description:
      "A 48-hour college-level hackathon organized by MBM University where student builders ignite ideas, collaborate, and deploy real-world tech.",
    contacts: [
      { label: "Email", value: "breakpoint@mbm.ac.in", href: "mailto:breakpoint@mbm.ac.in" },
      { label: "Student Lead", value: "+91 98765 43210", href: "tel:+919876543210" },
      { label: "Registration Desk", value: "+91 91234 56789", href: "tel:+919123456789" }
    ],
    addressLines: [
      "MBM UNIVERSITY",
      "Air Force Area, Ratanada",
      "Jodhpur, Rajasthan — 342011"
    ],
    socials: [
      { name: "Instagram", href: "https://instagram.com", icon: "instagram" },
      { name: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
      { name: "GitHub", href: "https://github.com", icon: "github" },
      { name: "X / Twitter", href: "https://x.com", icon: "x" }
    ],
    copyright: "© 2027 BreakPoint • MBM University. All rights reserved."
  }
};
