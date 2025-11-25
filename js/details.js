const servicesData = {
    'custom-website-development': {
        title: 'Custom Website Development',
        category: 'web-development',
        heroImage: 'assets/images/imgCustomWebsiteDevelopment.jfif',
        cardImage: 'assets/images/imgCustomWebsiteDevelopment.jfif',
        shortDescription: 'Pixel-perfect marketing sites and microsites built with modern stacks.',
        description: [
            'I will build a modern, blazing-fast website tailored to your brand. Every engagement starts with discovery, UX wireframes, and performance-first development.',
            'Expect clean, SEO-friendly code, layered animations, and meticulous QA to ensure the site shines on every device.'
        ],
        featureList: [
            'Custom design mapped to your brand system',
            'Responsive layouts for desktop, tablet, and mobile',
            'CMS/blog setup (Headless, WordPress, or Sanity)',
            'Contact forms with spam protection & automation',
            'Accessibility + Core Web Vitals optimization',
            '30 days of post-launch support'
        ],
        includes: [
            { label: 'Number of Pages', value: 'Up to 5 core pages' },
            { label: 'Tech Stack', value: 'React / Next.js / Astro' },
            { label: 'Design Customization', value: 'Full' },
            { label: 'Revisions', value: '3 rounds' },
            { label: 'Delivery Time', value: '7 days' }
        ],
        price: 500,
        priceNote: 'Starting from',
        rating: 4.9,
        reviewCount: 234,
        badge: 'popular',
        seller: 'sarah-johnson',
        reviews: [
            { name: 'John Smith', time: '2 weeks ago', rating: 5, text: 'The site not only looks incredible but also loads significantly faster. Sarah guided us through every step.' },
            { name: 'Emily Davis', time: '1 month ago', rating: 5, text: 'Great collaboration experience! She was proactive with suggestions and delivered ahead of schedule.' },
            { name: 'Michael Brown', time: '2 months ago', rating: 5, text: 'Clean code, detailed documentation, and flawless execution. Already planning phase two.' }
        ]
    },
    'ecommerce-store-build': {
        title: 'E-commerce Store Build',
        category: 'web-development',
        heroImage: 'assets/images/imgE-commerceWebsite.png',
        cardImage: 'assets/images/imgE-commerceWebsite.png',
        shortDescription: 'Shopify/WooCommerce stores with secure payments and automation.',
        description: [
            'Launch a conversion-optimized storefront with refined product pages, guided checkout, and back-office automation.',
            'Perfect for DTC brands needing analytics, inventory syncing, and retention flows out of the box.'
        ],
        featureList: [
            'Custom product templates & PDP sections',
            'Checkout, taxes, and shipping automation',
            'Email flows (abandoned cart, win-back)',
            'Inventory sync with ERPs/3PLs',
            'Analytics dashboards + event tracking',
            'Training call and Loom walkthroughs'
        ],
        includes: [
            { label: 'Platform', value: 'Shopify / WooCommerce' },
            { label: 'Products Setup', value: 'Up to 30' },
            { label: 'Integrations', value: 'Stripe, PayPal, Afterpay' },
            { label: 'Revisions', value: '3 rounds' },
            { label: 'Delivery Time', value: '10 days' }
        ],
        price: 1200,
        priceNote: 'Average project size',
        rating: 4.8,
        reviewCount: 189,
        badge: 'popular',
        seller: 'sarah-johnson',
        reviews: [
            { name: 'Priya Kapoor', time: '3 weeks ago', rating: 5, text: 'Checkout flow is slick and sales are already up 18%. Handoff documentation was A+.' },
            { name: 'Noah Peterson', time: '1 month ago', rating: 4.8, text: 'Appreciated the Klaviyo setup and automation support. Highly recommend.' }
        ]
    },
    'react-web-application': {
        title: 'React Web Application',
        category: 'web-development',
        heroImage: 'assets/images/imgReactWebApplication.jfif',
        cardImage: 'assets/images/imgReactWebApplication.jfif',
        shortDescription: 'Component-driven SPAs and dashboards built with React/Next.js.',
        description: [
            'Ship performant dashboards, internal tools, or customer portals powered by React, Next.js, and TypeScript.',
            'Includes API integration, authentication, testing setup, and deployment pipelines.'
        ],
        featureList: [
            'React / Next.js / Remix architecture',
            'Redux Toolkit / RTK Query / Zustand',
            'REST or GraphQL integration',
            'Full TypeScript coverage + Storybook',
            'Unit/integration tests & CI workflows',
            'Deployment to Vercel/Netlify/AWS'
        ],
        includes: [
            { label: 'Deliverable', value: 'SPA/SSR application' },
            { label: 'Testing', value: 'Jest + Playwright' },
            { label: 'Docs', value: 'Technical handoff' },
            { label: 'Revisions', value: 'Unlimited within scope' },
            { label: 'Delivery Time', value: '2-4 weeks' }
        ],
        price: 800,
        priceNote: 'Project-based pricing',
        rating: 4.9,
        reviewCount: 156,
        badge: 'new',
        seller: 'sarah-johnson',
        reviews: [
            { name: 'Leo Turner', time: '3 weeks ago', rating: 5, text: 'Code quality impressed our internal team. The component library saved us weeks.' },
            { name: 'Anita Flores', time: '1 month ago', rating: 4.9, text: 'Great collaboration with our backend engineers and flawless deployment.' }
        ]
    },
    'wordpress-customization': {
        title: 'WordPress Customization',
        category: 'web-development',
        heroImage: 'assets/images/imgWordPressCustomization.jfif',
        cardImage: 'assets/images/imgWordPressCustomization.jfif',
        shortDescription: 'Theme customization, plugin builds, and performance tuning.',
        description: [
            'Supercharge your WordPress site with custom themes, WooCommerce tweaks, or performance fixes.',
            'Includes security hardening, editor training, and Core Web Vitals optimization.'
        ],
        featureList: [
            'Custom Gutenberg blocks or Elementor widgets',
            'WooCommerce product/page customization',
            'Speed + caching + CDN setup',
            'Security hardening & scheduled backups',
            'Multilingual (WPML/Polylang) configuration',
            'Editor handbook & video walkthroughs'
        ],
        includes: [
            { label: 'Deliverable', value: 'Custom theme/plugin work' },
            { label: 'Plugins Configured', value: 'Up to 10' },
            { label: 'Revisions', value: '2 rounds' },
            { label: 'Delivery Time', value: '5 days' }
        ],
        price: 350,
        priceNote: 'Based on scope',
        rating: 4.7,
        reviewCount: 223,
        badge: 'popular',
        seller: 'sarah-johnson',
        reviews: [
            { name: 'Natalie V.', time: '2 weeks ago', rating: 5, text: 'Our WP site finally passes Core Web Vitals. Loved the quick Loom updates.' }
        ]
    },
    'api-development': {
        title: 'API Development & Integration',
        category: 'web-development',
        heroImage: 'assets/images/imgAPIDevelopment.jfif',
        cardImage: 'assets/images/imgAPIDevelopment.jfif',
        shortDescription: 'Secure REST/GraphQL APIs with documentation and monitoring.',
        description: [
            'Design and build scalable APIs with Node.js, Express, and TypeScript. Includes auth, rate limiting, and dashboards.',
            'Ideal for SaaS platforms, mobile backends, or third-party integrations.'
        ],
        featureList: [
            'OpenAPI/Swagger documentation',
            'Token-based authentication',
            'Background jobs & queues',
            'Monitoring + alerting setup',
            'Dockerized deployment scripts',
            'Knowledge transfer session'
        ],
        includes: [
            { label: 'Tech Stack', value: 'Node.js, Express, TypeScript' },
            { label: 'Docs', value: 'Swagger + README' },
            { label: 'Revisions', value: '2 rounds' },
            { label: 'Delivery Time', value: '7 days' }
        ],
        price: 600,
        priceNote: 'Fixed scope deliverable',
        rating: 4.8,
        reviewCount: 98,
        badge: 'new',
        seller: 'sarah-johnson',
        reviews: [
            { name: 'Victor Han', time: '1 month ago', rating: 4.9, text: 'API shipped ready for prod with great tests. Plugged into our mobile app instantly.' }
        ]
    },
    'website-redesign': {
        title: 'Website Redesign & Optimization',
        category: 'design',
        heroImage: 'assets/images/imgWebsiteRedesign.jfif',
        cardImage: 'assets/images/imgWebsiteRedesign.jfif',
        shortDescription: 'Conversion-focused redesigns with modern UI/UX and accessibility.',
        description: [
            'Transform outdated experiences into modern, on-brand journeys with measurable uplift on key KPIs.',
            'Includes UX auditing, high-fidelity mockups, and development-ready assets.'
        ],
        featureList: [
            'Experience audit & heuristic review',
            'User flows + sitemap refresh',
            'High-fidelity responsive mockups',
            'Component library & handoff docs',
            'Accessibility (WCAG 2.1 AA) compliance',
            'Design QA during build'
        ],
        includes: [
            { label: 'Pages Included', value: 'Up to 6' },
            { label: 'Deliverables', value: 'Figma + specs + assets' },
            { label: 'Revisions', value: 'Unlimited within sprint' },
            { label: 'Delivery Time', value: '8 days' }
        ],
        price: 450,
        priceNote: 'Average engagement',
        rating: 4.9,
        reviewCount: 267,
        badge: 'popular',
        seller: 'michael-chen',
        reviews: [
            { name: 'Laura B.', time: '3 weeks ago', rating: 5, text: 'Bounce rate dropped 22%. Michael’s designs are gorgeous and dev-ready.' }
        ]
    },
    'logo-design-package': {
        title: 'Logo Design Package',
        category: 'design',
        heroImage: 'assets/images/imgLogoDesignPackage.jfif',
        cardImage: 'assets/images/imgLogoDesignPackage.jfif',
        shortDescription: 'Three unique concepts with unlimited revisions and brand guide.',
        description: [
            'Craft a timeless mark backed by strategy. Deliverables include full logo suite, color, type, and usage rules.'
        ],
        featureList: [
            'Brand questionnaire + moodboard',
            '3 initial directions, unlimited edits on chosen concept',
            'Primary, secondary, and icon marks',
            'Color palette + typography pairings',
            'Social avatar + favicon exports',
            'Mini brand guide (PDF)'
        ],
        includes: [
            { label: 'Concepts', value: '3' },
            { label: 'Files', value: 'AI, EPS, SVG, PNG, PDF' },
            { label: 'Revisions', value: 'Unlimited' },
            { label: 'Delivery Time', value: '5 days' }
        ],
        price: 99,
        priceNote: 'Flat rate',
        rating: 4.8,
        reviewCount: 189,
        badge: 'popular',
        seller: 'lisa-anderson',
        reviews: [
            { name: 'Marcus Lee', time: '2 weeks ago', rating: 5, text: 'Our new logo nails the brief. Lisa was fast and detail-obsessed.' }
        ]
    },
    'brand-identity-package': {
        title: 'Brand Identity Package',
        category: 'design',
        heroImage: 'assets/images/imgBrandIdentityPackage.jfif',
        cardImage: 'assets/images/imgBrandIdentityPackage.jfif',
        shortDescription: 'Complete identity system with guidelines, templates, and assets.',
        description: [
            'Elevate your brand with a cohesive visual system covering logos, type, color, iconography, and collateral.'
        ],
        featureList: [
            'Logo suite (primary, secondary, submark)',
            'Color system + usage ratios',
            'Typography hierarchy + usage',
            'Iconography / illustration references',
            'Business card + social templates',
            'Comprehensive brand book (PDF)'
        ],
        includes: [
            { label: 'Brand Book', value: '40+ pages' },
            { label: 'Templates', value: 'Business card + social' },
            { label: 'Revisions', value: 'Unlimited within scope' },
            { label: 'Delivery Time', value: '12 days' }
        ],
        price: 450,
        priceNote: 'Project-based',
        rating: 4.9,
        reviewCount: 178,
        badge: 'popular',
        seller: 'lisa-anderson',
        reviews: [
            { name: 'Sophie Patel', time: '1 month ago', rating: 5, text: 'Every deliverable was so thoughtful. Launching our brand felt effortless.' }
        ]
    },
    'social-media-management': {
        title: 'Social Media Management',
        category: 'marketing',
        heroImage: 'assets/images/imgSocialMediaManagementServices.jfif',
        cardImage: 'assets/images/imgSocialMediaManagementServices.jfif',
        shortDescription: 'Monthly strategy, content, and community management for 3 platforms.',
        description: [
            'Build a consistent, on-brand presence with monthly content calendars, creative, scheduling, and reporting.'
        ],
        featureList: [
            'Strategy workshop + tone doc',
            '12-15 posts per month',
            'Copywriting, creative direction, hashtags',
            'Inbox/community management',
            'Monthly analytics deck + insights',
            'Ad hoc campaign support'
        ],
        includes: [
            { label: 'Platforms Managed', value: 'Up to 3' },
            { label: 'Content Volume', value: '12-15 posts/mo' },
            { label: 'Revisions', value: 'Unlimited' },
            { label: 'Delivery Time', value: 'Ongoing retainer' }
        ],
        price: 299,
        priceNote: 'Per month',
        rating: 4.8,
        reviewCount: 98,
        badge: 'popular',
        seller: 'david-kim',
        reviews: [
            { name: 'Hannah S.', time: '1 month ago', rating: 5, text: 'Follower growth and engagement spiked. David’s reporting keeps us aligned.' }
        ]
    },
    'video-editing': {
        title: 'Video Editing & Post Production',
        category: 'video-editing',
        heroImage: 'assets/images/imgVideoEditing.jfif',
        cardImage: 'assets/images/imgVideoEditing.jfif',
        shortDescription: 'Professional edits up to 5 minutes with graphics, sound, and color.',
        description: [
            'Transform raw footage into polished stories optimized for ads, social, or internal comms.'
        ],
        featureList: [
            'Color correction & grading',
            'Motion graphics, titles, lower thirds',
            'Licensed music + SFX',
            'Captions/subtitles (SRT)',
            'Social cut-downs included',
            '2 revision rounds'
        ],
        includes: [
            { label: 'Video Length', value: 'Up to 5 minutes' },
            { label: 'Deliverables', value: '4K master + social ratios' },
            { label: 'Revisions', value: '2 rounds' },
            { label: 'Delivery Time', value: '4 days' }
        ],
        price: 150,
        priceNote: 'Per video',
        rating: 4.9,
        reviewCount: 267,
        badge: 'popular',
        seller: 'jessica-martinez',
        reviews: [
            { name: 'Daniel R.', time: '2 weeks ago', rating: 5, text: 'Cinematic polish and clean audio. Ready for ads right away.' }
        ]
    },
    'seo-content-writing': {
        title: 'SEO Content Writing',
        category: 'writing',
        heroImage: 'assets/images/imgSEOOptimization.jfif',
        cardImage: 'assets/images/imgSEOOptimization.jfif',
        shortDescription: '1,000-word articles optimized for search intent and conversions.',
        description: [
            'Data-backed blog posts, guides, and landing page copy that balance readability with SEO best practices.'
        ],
        featureList: [
            'Keyword & SERP analysis',
            'Outline + meta data creation',
            'Internal/external linking strategy',
            'Royalty-free imagery suggestions',
            'Delivery as Google Doc + HTML',
            '2 revision rounds'
        ],
        includes: [
            { label: 'Word Count', value: '1,000 words (standard)' },
            { label: 'Research', value: 'Included' },
            { label: 'Revisions', value: '2 rounds' },
            { label: 'Delivery Time', value: '3 days' }
        ],
        price: 75,
        priceNote: 'Per article',
        rating: 4.9,
        reviewCount: 156,
        badge: 'popular',
        seller: 'emily-rodriguez',
        reviews: [
            { name: 'Olivia Park', time: '2 weeks ago', rating: 5, text: 'Content ranks and flows beautifully. Emily captured our tone instantly.' }
        ]
    }
};

const freelancersData = {
    'sarah-johnson': {
        name: 'Sarah Johnson',
        title: 'Full-Stack Web Developer',
        avatar: 'assets/images/imgSarahJohnson.jfif',
        rating: 4.9,
        reviewCount: 127,
        hourlyRate: 75,
        badges: ['Top Rated', 'Available Now'],
        about: [
            'Full-stack engineer helping startups and agencies launch performant marketing sites, SaaS apps, and custom dashboards.',
            'I value clean architecture, proactive communication, and thoughtful documentation so you can scale confidently.'
        ],
        skills: ['React / Next.js', 'TypeScript', 'Node.js', 'GraphQL', 'MongoDB', 'AWS', 'CI/CD'],
        stats: { projects: '127', satisfaction: '98%', experience: '5 Years', response: '24hr' },
        portfolioImages: [
            'assets/images/imgCustomWebsiteDevelopment.jfif',
            'assets/images/imgE-commerceWebsite.png',
            'assets/images/imgReactWebApplication.jfif',
            'assets/images/imgWebsiteRedesign.jfif'
        ],
        education: [
            { title: 'B.S. Computer Science', meta: 'University of Washington · 2015-2019' },
            { title: 'AWS Certified Developer', meta: 'Amazon Web Services · 2021' },
            { title: 'Meta React Advanced Certification', meta: 'Meta · 2022' }
        ],
        reviews: servicesData['custom-website-development'].reviews
    },
    'michael-chen': {
        name: 'Michael Chen',
        title: 'Senior UI/UX Designer',
        avatar: 'assets/images/imgMichaelChen.jfif',
        rating: 4.8,
        reviewCount: 98,
        hourlyRate: 65,
        badges: ['Top Rated'],
        about: [
            'I design human-centered product experiences for SaaS, fintech, and eCommerce brands.',
            'My deliverables include research synthesis, clickable prototypes, and developer-ready specs.'
        ],
        skills: ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'Motion', 'Accessibility'],
        stats: { projects: '110', satisfaction: '97%', experience: '7 Years', response: '12hr' },
        portfolioImages: [
            'assets/images/imgUI-UXDesign.jfif',
            'assets/images/imgBrandIdentityPackage.jfif',
            'assets/images/imgCustomWebsiteDevelopment.jfif',
            'assets/images/imgReactWebApplication.jfif'
        ],
        education: [
            { title: 'B.A. Visual Communication', meta: 'Parsons School of Design · 2012-2016' },
            { title: 'Google UX Certificate', meta: 'Google · 2020' }
        ],
        reviews: [
            { name: 'Laura Chen', time: '3 weeks ago', rating: 5, text: 'Michael elevated the entire product experience and documented everything meticulously.' }
        ]
    },
    'emily-rodriguez': {
        name: 'Emily Rodriguez',
        title: 'Senior Content Strategist',
        avatar: 'assets/images/imgEmilyRodriguez.jfif',
        rating: 4.9,
        reviewCount: 156,
        hourlyRate: 45,
        badges: ['Available Now'],
        about: [
            'I write SEO-informed content that speaks to humans first and algorithms second.',
            'Every deliverable includes briefs, outlines, internal linking plans, and optimization checklists.'
        ],
        skills: ['SEO Strategy', 'Copywriting', 'SurferSEO', 'MarketMuse', 'Content Briefs'],
        stats: { projects: '210', satisfaction: '99%', experience: '6 Years', response: '6hr' },
        portfolioImages: [
            'assets/images/imgSEOOptimization.jfif',
            'assets/images/imgBrandIdentityPackage.jfif',
            'assets/images/imgLogoDesignPackage.jfif',
            'assets/images/imgCustomWebsiteDevelopment.jfif'
        ],
        education: [
            { title: 'B.A. Journalism', meta: 'NYU · 2012-2016' }
        ],
        reviews: servicesData['seo-content-writing'].reviews
    },
    'david-kim': {
        name: 'David Kim',
        title: 'Digital Marketing Strategist',
        avatar: 'assets/images/imgDavidKim.jfif',
        rating: 4.7,
        reviewCount: 203,
        hourlyRate: 55,
        badges: ['Top Rated'],
        about: [
            'I help scaling brands build full-funnel acquisition strategies spanning search, social, and lifecycle.',
            'Expect detailed reporting, experimentation roadmaps, and collaboration with your in-house teams.'
        ],
        skills: ['SEO', 'Paid Media', 'Analytics', 'Content Strategy', 'Email Automation'],
        stats: { projects: '160', satisfaction: '96%', experience: '8 Years', response: '8hr' },
        portfolioImages: [
            'assets/images/imgSocialMediaManagementServices.jfif',
            'assets/images/imgSEOOptimization.jfif',
            'assets/images/imgBrandIdentityPackage.jfif',
            'assets/images/imgVideoEditing.jfif'
        ],
        education: [
            { title: 'MBA, Marketing', meta: 'UCLA Anderson · 2013-2015' }
        ],
        reviews: servicesData['social-media-management'].reviews
    },
    'jessica-martinez': {
        name: 'Jessica Martinez',
        title: 'Senior Video Editor',
        avatar: 'assets/images/imgJessicaMartinez.jfif',
        rating: 4.8,
        reviewCount: 89,
        hourlyRate: 60,
        badges: ['Top Rated'],
        about: [
            'Storyboard-to-finish editing for commercials, explainers, and course content.',
            'I deliver spotless audio, color, motion, and exports for every platform you ship to.'
        ],
        skills: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Motion Graphics'],
        stats: { projects: '140', satisfaction: '98%', experience: '6 Years', response: '10hr' },
        portfolioImages: [
            'assets/images/imgVideoEditing.jfif',
            'assets/images/imgFMP1.jfif',
            'assets/images/imgFMP2.jfif',
            'assets/images/imgBrandIdentityPackage.jfif'
        ],
        education: [
            { title: 'B.A. Film & Media', meta: 'USC · 2010-2014' }
        ],
        reviews: servicesData['video-editing'].reviews
    },
    'robert-taylor': {
        name: 'Robert Taylor',
        title: 'Mobile App Developer',
        avatar: 'assets/images/imgRobertTaylor.jfif',
        rating: 4.9,
        reviewCount: 112,
        hourlyRate: 85,
        badges: ['Top Rated'],
        about: [
            'Cross-platform engineer specializing in React Native & Flutter with production deployments on App Store/Play.',
            'Partner with me for MVPs, enterprise mobility, or upgrades to existing apps.'
        ],
        skills: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'App Store'],
        stats: { projects: '90', satisfaction: '97%', experience: '7 Years', response: '12hr' },
        portfolioImages: [
            'assets/images/imgReactWebApplication.jfif',
            'assets/images/imgE-commerceWebsite.png',
            'assets/images/imgAPIDevelopment.jfif',
            'assets/images/imgWebsiteRedesign.jfif'
        ],
        education: [
            { title: 'B.S. Software Engineering', meta: 'Georgia Tech · 2011-2015' }
        ],
        reviews: [
            { name: 'Ethan D.', time: '1 month ago', rating: 5, text: 'Feature-complete app delivered with CI/CD and crisp documentation.' }
        ]
    },
    'lisa-anderson': {
        name: 'Lisa Anderson',
        title: 'Brand & Visual Designer',
        avatar: 'assets/images/imgLisaAnderson.jfif',
        rating: 4.8,
        reviewCount: 145,
        hourlyRate: 50,
        badges: ['Available Now'],
        about: [
            'I help bold brands express their personality through identity systems, packaging, and marketing collateral.',
            'Expect collaborative workshops, thoughtful exploration, and production-ready files.'
        ],
        skills: ['Illustrator', 'Photoshop', 'InDesign', 'Brand Strategy', 'Packaging'],
        stats: { projects: '180', satisfaction: '98%', experience: '9 Years', response: '6hr' },
        portfolioImages: [
            'assets/images/imgBrandIdentityPackage.jfif',
            'assets/images/imgLogoDesignPackage.jfif',
            'assets/images/imgUI-UXDesign.jfif',
            'assets/images/imgFMP1.jfif'
        ],
        education: [
            { title: 'B.F.A. Graphic Design', meta: 'RISD · 2008-2012' }
        ],
        reviews: servicesData['brand-identity-package'].reviews
    },
    'james-wilson': {
        name: 'James Wilson',
        title: 'Data Analyst & BI Developer',
        avatar: 'assets/images/imgJamesWilson.jfif',
        rating: 4.7,
        reviewCount: 78,
        hourlyRate: 70,
        badges: ['Top Rated'],
        about: [
            'I turn messy datasets into dashboards, forecasts, and automation that drive confident decisions.',
            'Experience spans SaaS, logistics, and finance teams needing scalable data foundations.'
        ],
        skills: ['Python', 'SQL', 'Tableau', 'Looker', 'Power BI', 'dbt'],
        stats: { projects: '120', satisfaction: '95%', experience: '6 Years', response: '18hr' },
        portfolioImages: [
            'assets/images/imgFMP2.jfif',
            'assets/images/imgAPIDevelopment.jfif',
            'assets/images/imgSEOOptimization.jfif',
            'assets/images/imgWebsiteRedesign.jfif'
        ],
        education: [
            { title: 'B.S. Economics', meta: 'University of Michigan · 2010-2014' }
        ],
        reviews: [
            { name: 'Caleb W.', time: '1 month ago', rating: 4.8, text: 'James automated our weekly KPIs and built a data dictionary our execs actually use.' }
        ]
    }
};

const categoriesData = {
    'web-development': {
        title: 'Web Development',
        icon: '💻',
        servicesCount: '5,234 Services Available',
        description: [
            'Build high-performing websites, eCommerce stores, and custom applications with experienced developers.',
            'From marketing sites to complex SaaS platforms, our developers ship secure, responsive experiences.'
        ],
        subcategories: ['Frontend Development', 'Backend Development', 'Full Stack', 'E-commerce', 'React', 'Node.js', 'WordPress'],
        serviceSlugs: ['custom-website-development', 'ecommerce-store-build', 'react-web-application', 'wordpress-customization', 'api-development', 'website-redesign']
    },
    'design': {
        title: 'Design',
        icon: '🎨',
        servicesCount: '3,891 Services Available',
        description: [
            'Translate your brand vision into memorable visuals, interfaces, and marketing assets.',
            'Work with brand, product, and motion designers who deliver pixel-perfect outcomes.'
        ],
        subcategories: ['Brand Identity', 'Logo Design', 'UI/UX Design', 'Product Design', 'Illustration'],
        serviceSlugs: ['logo-design-package', 'brand-identity-package', 'ui-ux-design', 'website-redesign']
    },
    'writing': {
        title: 'Writing & Translation',
        icon: '✍️',
        servicesCount: '2,456 Services Available',
        description: [
            'From landing pages to long-form content, our writers craft persuasive, on-brand messaging.',
            'Specialists cover copywriting, technical writing, localization, and thought leadership.'
        ],
        subcategories: ['Copywriting', 'Blog Posts', 'Technical Writing', 'Localization'],
        serviceSlugs: ['seo-content-writing']
    },
    'mobile-apps': {
        title: 'Mobile Apps',
        icon: '📱',
        servicesCount: '1,923 Services Available',
        description: [
            'Bring your product to iOS and Android with cross-platform experts experienced in modern frameworks.',
            'Perfect for MVPs, SaaS companions, or enterprise mobility solutions.'
        ],
        subcategories: ['React Native', 'Flutter', 'Swift/Kotlin', 'App UI/UX'],
        serviceSlugs: ['react-web-application', 'custom-website-development']
    },
    'marketing': {
        title: 'Digital Marketing',
        icon: '📊',
        servicesCount: '4,567 Services Available',
        description: [
            'Grow your audience through SEO, paid media, lifecycle, and influencer campaigns managed by experts.',
            'Blend creative experimentation with data-backed decisions for steady growth.'
        ],
        subcategories: ['SEO', 'Paid Ads', 'Social Media', 'Email Marketing'],
        serviceSlugs: ['social-media-management', 'seo-content-writing']
    },
    'video-editing': {
        title: 'Video & Animation',
        icon: '🎬',
        servicesCount: '1,234 Services Available',
        description: [
            'Tell stories through cinematic edits, explainers, and branded motion graphics.',
            'Perfect for ads, course content, and internal communications.'
        ],
        subcategories: ['Video Editing', 'Motion Graphics', 'Explainers', 'Post Production'],
        serviceSlugs: ['video-editing', 'brand-identity-package']
    },
    'music-audio': {
        title: 'Music & Audio',
        icon: '🔊',
        servicesCount: '987 Services Available',
        description: [
            'Enhance your productions with professional mixing, mastering, sound design, and voiceover talent.'
        ],
        subcategories: ['Voiceover', 'Podcast Editing', 'Sound Effects', 'Mixing & Mastering'],
        serviceSlugs: ['video-editing']
    },
    'business': {
        title: 'Business & Consulting',
        icon: '💼',
        servicesCount: '2,345 Services Available',
        description: [
            'Partner with consultants for strategy, automation, and operational excellence.',
            'Ideal for founders needing business plans, financial modeling, or analytics.'
        ],
        subcategories: ['Business Plans', 'Strategy', 'Automation', 'Analytics'],
        serviceSlugs: ['seo-content-writing', 'brand-identity-package']
    },
    'photography': {
        title: 'Photography',
        icon: '📸',
        servicesCount: '1,567 Services Available',
        description: [
            'High-quality product, lifestyle, and event photography with expert retouching.'
        ],
        subcategories: ['Product Photos', 'Lifestyle', 'Retouching', 'Editorial'],
        serviceSlugs: ['logo-design-package']
    },
    'data-entry': {
        title: 'Data Entry & Admin',
        icon: '🔧',
        servicesCount: '3,234 Services Available',
        description: [
            'Offload repetitive workflows—research, transcription, CRM updates, and more.'
        ],
        subcategories: ['Virtual Assistance', 'Research', 'Transcription', 'Automation'],
        serviceSlugs: ['wordpress-customization']
    },
    'translation': {
        title: 'Translation & Localization',
        icon: '🌐',
        servicesCount: '1,456 Services Available',
        description: [
            'Reach global audiences with native translators delivering culturally accurate localization.'
        ],
        subcategories: ['Document Translation', 'Localization', 'Subtitling', 'Transcreation'],
        serviceSlugs: ['seo-content-writing']
    },
    'analytics': {
        title: 'Data & Analytics',
        icon: '📈',
        servicesCount: '987 Services Available',
        description: [
            'Dashboards, forecasting, and automation that keep teams aligned on metrics that matter.'
        ],
        subcategories: ['Dashboarding', 'Forecasting', 'Data Engineering'],
        serviceSlugs: ['wordpress-customization', 'seo-content-writing']
    }
};

const jobsData = {
    'react-ecommerce': {
        title: 'Need a React Developer for E-commerce Website',
        status: 'Active',
        tags: ['React', 'Node.js', 'MongoDB', 'E-commerce'],
        meta: {
            location: 'Remote',
            budget: '$2,000 - $3,000',
            duration: '2-4 weeks',
            posted: 'Posted 2 days ago'
        },
        description: [
            'We are looking for an experienced React developer to build a modern e-commerce experience from scratch.',
            'You will collaborate with our product lead and integrate with an existing Node.js backend that powers our catalog and order management.'
        ],
        scope: [
            'Product catalog with search, filters, and merchandising blocks',
            'Shopping cart, checkout, and order confirmation flows',
            'Customer accounts with saved orders and wishlists',
            'Stripe and PayPal integrations',
            'Admin dashboard for products, inventory, and fulfillment updates',
            'Fully responsive layout with SEO best practices'
        ],
        requirements: [
            '3+ years building production React apps',
            'Comfortable with Node.js, Express, and MongoDB',
            'Experience integrating payment providers',
            'Solid understanding of RESTful APIs and auth patterns',
            'Clear communication and ability to demo progress twice a week'
        ],
        timeline: 'We expect delivery within 2-4 weeks with daily async updates and twice-weekly walkthroughs.',
        client: {
            name: 'TechStart Inc.',
            location: 'United States',
            rating: 4.8,
            reviewCount: 15,
            avatar: 'assets/images/imgFMP1.jfif'
        },
        overview: [
            { label: 'Budget', value: '$2,000 - $3,000' },
            { label: 'Duration', value: '2-4 weeks' },
            { label: 'Experience Level', value: 'Intermediate to Expert' },
            { label: 'Proposals', value: '12 proposals received' }
        ]
    },
    'uiux-mobile-app': {
        title: 'UI/UX Designer Needed for Mobile App',
        status: 'Active',
        tags: ['UI/UX Design', 'Figma', 'Mobile App'],
        meta: {
            location: 'Remote',
            budget: '$1,500 - $2,000',
            duration: '1-2 weeks',
            posted: 'Posted 1 day ago'
        },
        description: [
            'FitLife Labs is shipping a new fitness companion app and needs a designer to translate our wireframes into beautiful, high-converting UI.',
            'You will own end-to-end visuals for onboarding, workout tracking, progress dashboards, and social challenges.'
        ],
        scope: [
            'Create high-fidelity Figma screens for iOS and Android',
            'Design reusable components and variant states',
            'Deliver motion/interaction references for complex transitions',
            'Package developer-ready specs and asset exports',
            'Provide a lightweight style guide for future releases'
        ],
        requirements: [
            'Portfolio of mobile app projects',
            'Expert-level Figma knowledge',
            'Understanding of accessibility and platform guidelines',
            'Comfortable running quick user feedback sessions'
        ],
        timeline: 'Looking to kick off immediately and finalize core screens within two sprints (10 business days).',
        client: {
            name: 'FitLife Labs',
            location: 'Canada',
            rating: 4.9,
            reviewCount: 22,
            avatar: 'assets/images/imgFMP2.jfif'
        },
        overview: [
            { label: 'Budget', value: '$1,500 - $2,000' },
            { label: 'Duration', value: '1-2 weeks' },
            { label: 'Experience Level', value: 'Senior UI/UX Designer' },
            { label: 'Proposals', value: '8 proposals received' }
        ]
    },
    'blog-content-writer': {
        title: 'Content Writer for Blog Posts',
        status: 'Active',
        tags: ['Content Writing', 'SEO', 'Blogging'],
        meta: {
            location: 'Remote',
            budget: '$500 - $800',
            duration: '1 week',
            posted: 'Posted 3 days ago'
        },
        description: [
            'TechVerse Media publishes weekly deep dives on SaaS tooling and AI productivity workflows.',
            'We need a writer who can interview SMEs, synthesize notes, and produce conversion-friendly long-form articles.'
        ],
        scope: [
            'Research and outline 10 blog posts (1,200 words each)',
            'Incorporate provided keywords and internal linking strategy',
            'Deliver copy in Google Docs plus HTML snippets for CMS',
            'Recommend imagery or diagrams to support each section'
        ],
        requirements: [
            'Native-level English writing',
            'SEO fundamentals (schema, metadata, linking)',
            'Ability to match our established tone/voice',
            'Experience writing about B2B software or AI'
        ],
        timeline: 'Articles are due within 7 days of kickoff with rolling delivery preferred.',
        client: {
            name: 'TechVerse Media',
            location: 'United Kingdom',
            rating: 4.7,
            reviewCount: 31,
            avatar: 'assets/images/imgJohnSmith.jfif'
        },
        overview: [
            { label: 'Budget', value: '$500 - $800' },
            { label: 'Duration', value: '1 week' },
            { label: 'Experience Level', value: 'Content Specialist' },
            { label: 'Proposals', value: '15 proposals received' }
        ]
    },
    'wordpress-customization': {
        title: 'WordPress Website Customization',
        status: 'Active',
        tags: ['WordPress', 'PHP', 'Customization'],
        meta: {
            location: 'Remote',
            budget: '$300 - $500',
            duration: '3-5 days',
            posted: 'Posted 5 days ago'
        },
        description: [
            'We manage a boutique travel site that needs new landing sections, performance tuning, and plugin cleanup.',
            'You will work inside our staging environment and hand off a changelog before deployment.'
        ],
        scope: [
            'Implement three new hero blocks using Advanced Custom Fields',
            'Optimize page speed (Core Web Vitals green across the site)',
            'Audit plugins and remove redundant modules',
            'Tighten security (backups, firewall rules, and reCAPTCHA on forms)'
        ],
        requirements: [
            'Expertise with WordPress + PHP templating',
            'Experience configuring caching/CDN layers',
            'Comfortable working with Git-based workflows',
            'Attention to detail with QA and documentation'
        ],
        timeline: 'We want to deploy updates within 5 days of project start with a mid-week review.',
        client: {
            name: 'BrightWeb Studio',
            location: 'Australia',
            rating: 4.8,
            reviewCount: 19,
            avatar: 'assets/images/imgWordPressCustomization.jfif'
        },
        overview: [
            { label: 'Budget', value: '$300 - $500' },
            { label: 'Duration', value: '3-5 days' },
            { label: 'Experience Level', value: 'Intermediate WordPress Developer' },
            { label: 'Proposals', value: '20 proposals received' }
        ]
    },
    'social-media-campaign': {
        title: 'Social Media Marketing Campaign',
        status: 'Active',
        tags: ['Social Media', 'Marketing', 'Content Creation'],
        meta: {
            location: 'Remote',
            budget: '$1,000 - $1,500',
            duration: '3 months',
            posted: 'Posted 1 week ago'
        },
        description: [
            'Nova Gadgets is rolling out a new line of smart accessories and needs a cohesive social strategy across Instagram, TikTok, and LinkedIn.',
            'You will own content planning, creative briefs, scheduling, and performance reporting.'
        ],
        scope: [
            '3-month content calendar with campaign themes',
            '12-15 posts per month (mix of video, static, and carousels)',
            'Community management and response templates',
            'Bi-weekly analytics recap with optimization ideas'
        ],
        requirements: [
            'Proven track record running multi-channel campaigns',
            'Ability to edit lightweight social-first video',
            'Fluent in social analytics and KPI reporting',
            'Availability for weekly stand-ups with our in-house lead'
        ],
        timeline: 'Campaign begins next month; prep work starts immediately with assets finalized two weeks prior to launch.',
        client: {
            name: 'Nova Gadgets',
            location: 'United States',
            rating: 4.7,
            reviewCount: 18,
            avatar: 'assets/images/imgSocialMediaManagementServices.jfif'
        },
        overview: [
            { label: 'Budget', value: '$1,000 - $1,500' },
            { label: 'Duration', value: '3 months' },
            { label: 'Experience Level', value: 'Marketing Strategist' },
            { label: 'Proposals', value: '6 proposals received' }
        ]
    }
};

function getQueryParam(key, fallback) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key) || fallback;
}

function populateCategoriesPage() {
    if (document.body.dataset.page !== 'category-details') return;
    const slug = getQueryParam('category', 'web-development');
    const data = categoriesData[slug] || categoriesData['web-development'];
    const categoryServices = document.getElementById('category-services-grid');

    document.title = `${data.title} - Category Details | FreelanceHub`;
    document.getElementById('category-breadcrumb').textContent = data.title;
    document.getElementById('category-title').textContent = data.title;
    document.getElementById('category-icon').textContent = data.icon;
    document.getElementById('category-count').textContent = data.servicesCount;

    const descContainer = document.getElementById('category-description');
    descContainer.innerHTML = '';
    data.description.forEach(text => {
        const p = document.createElement('p');
        p.textContent = text;
        descContainer.appendChild(p);
    });

    const subsContainer = document.getElementById('category-subcategories');
    subsContainer.innerHTML = '';
    data.subcategories.forEach(sub => {
        const badge = document.createElement('span');
        badge.className = 'badge badge-primary';
        badge.textContent = sub;
        subsContainer.appendChild(badge);
    });

    categoryServices.innerHTML = '';
    data.serviceSlugs.forEach(serviceSlug => {
        const service = servicesData[serviceSlug];
        if (!service) return;
        const card = document.createElement('div');
        card.className = 'card filter-item';
        card.dataset.category = service.badge === 'new' ? 'new' : 'popular';
        card.innerHTML = `
            <img src="${service.cardImage}" alt="${service.title}" class="card-img">
            <h4 class="card-title">${service.title}</h4>
            <div class="rating mb-2">
                <span class="stars">★★★★★</span>
                <span>${service.rating.toFixed(1)} (${service.reviewCount})</span>
            </div>
            <p class="card-body">${service.shortDescription}</p>
            <div class="card-footer">
                <span class="price">$${service.price.toLocaleString()}</span>
                <a href="service-details.html?service=${serviceSlug}" class="btn btn-sm btn-primary">View Details</a>
            </div>
        `;
        categoryServices.appendChild(card);
    });
}

function populateServicePage() {
    if (document.body.dataset.page !== 'service-details') return;
    const slug = getQueryParam('service', 'custom-website-development');
    const data = servicesData[slug] || servicesData['custom-website-development'];

    document.title = `${data.title} - Service Details | FreelanceHub`;
    document.getElementById('service-breadcrumb').textContent = data.title;
    document.getElementById('service-hero-image').src = data.heroImage;
    document.getElementById('service-title').textContent = data.title;
    document.getElementById('service-rating').innerHTML = `<span class="stars">★★★★★</span><span>${data.rating.toFixed(1)} (${data.reviewCount} reviews)</span>`;
    document.getElementById('service-price').textContent = `$${data.price.toLocaleString()}`;
    document.getElementById('service-price-note').textContent = data.priceNote;
    document.getElementById('service-order-link').href = `checkout.html?service=${slug}`;

    const descContainer = document.getElementById('service-description');
    descContainer.innerHTML = '';
    data.description.forEach(text => {
        const p = document.createElement('p');
        p.textContent = text;
        descContainer.appendChild(p);
    });
    const list = document.createElement('ul');
    list.style.margin = '1rem 0';
    list.style.paddingLeft = '1.5rem';
    list.style.color = 'var(--text-gray)';
    data.featureList.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
    });
    descContainer.appendChild(list);

    const includesContainer = document.getElementById('service-includes');
    includesContainer.innerHTML = '';
    data.includes.forEach(item => {
        const row = document.createElement('div');
        row.className = 'flex flex-between';
        row.style.padding = '0.75rem 0';
        row.style.borderBottom = '1px solid var(--border-color)';
        row.innerHTML = `<span>${item.label}</span><strong>${item.value}</strong>`;
        includesContainer.appendChild(row);
    });

    const seller = freelancersData[data.seller];
    if (seller) {
        document.getElementById('service-seller-image').src = seller.avatar;
        document.getElementById('service-seller-name').textContent = seller.name;
        document.getElementById('service-seller-title').textContent = seller.title;
        document.getElementById('service-seller-rating').innerHTML = `<span class="stars">★★★★★</span><span>${seller.rating.toFixed(1)}</span>`;
        document.getElementById('service-seller-link').href = `freelancer-profile.html?freelancer=${data.seller}`;
    }

    const reviewsContainer = document.getElementById('service-reviews');
    reviewsContainer.innerHTML = '';
    data.reviews.forEach(review => {
        const wrapper = document.createElement('div');
        wrapper.style.padding = '1.5rem 0';
        wrapper.style.borderBottom = '1px solid var(--border-color)';
        wrapper.innerHTML = `
            <div class="flex flex-between mb-2">
                <div>
                    <strong>${review.name}</strong>
                    <div class="rating" style="font-size: 0.875rem;">
                        <span class="stars">★★★★★</span>
                    </div>
                </div>
                <span style="color: var(--text-gray); font-size: 0.875rem;">${review.time}</span>
            </div>
            <p>${review.text}</p>
        `;
        reviewsContainer.appendChild(wrapper);
    });
    document.getElementById('service-review-count').textContent = `Reviews (${data.reviewCount})`;
}

function populateFreelancerPage() {
    if (document.body.dataset.page !== 'freelancer-profile') return;
    const slug = getQueryParam('freelancer', 'sarah-johnson');
    const data = freelancersData[slug] || freelancersData['sarah-johnson'];

    document.title = `${data.name} - Freelancer Profile | FreelanceHub`;
    document.getElementById('freelancer-breadcrumb').textContent = data.name;
    document.getElementById('freelancer-avatar').src = data.avatar;
    document.getElementById('freelancer-name').textContent = data.name;
    document.getElementById('freelancer-title').textContent = data.title;
    document.getElementById('freelancer-rating').innerHTML = `<span class="stars">★★★★★</span><span>${data.rating.toFixed(1)} (${data.reviewCount} reviews)</span>`;
    document.getElementById('freelancer-rate').innerHTML = `$${data.hourlyRate}<small class="price-small">/hour</small>`;

    const badgesContainer = document.getElementById('freelancer-badges');
    if (badgesContainer) {
        badgesContainer.innerHTML = '';
        data.badges.forEach(badge => {
            const span = document.createElement('span');
            span.className = badge.includes('Top') ? 'badge badge-success' : 'badge badge-primary';
            span.textContent = badge;
            badgesContainer.appendChild(span);
        });
    }

    const aboutContainer = document.getElementById('freelancer-about');
    if (aboutContainer) {
        aboutContainer.innerHTML = '';
        data.about.forEach(text => {
            const p = document.createElement('p');
            p.textContent = text;
            aboutContainer.appendChild(p);
        });
    }

    const skillsContainer = document.getElementById('freelancer-skills');
    if (skillsContainer) {
        skillsContainer.innerHTML = '';
        data.skills.forEach(skill => {
            const span = document.createElement('span');
            span.className = 'badge badge-primary';
            span.textContent = skill;
            skillsContainer.appendChild(span);
        });
    }

    const portfolioContainer = document.getElementById('freelancer-portfolio');
    if (portfolioContainer) {
        portfolioContainer.innerHTML = '';
        data.portfolioImages.forEach(src => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = `${data.name} portfolio`;
            portfolioContainer.appendChild(img);
        });
    }

    const statsContainer = document.getElementById('freelancer-stats');
    if (statsContainer) {
        statsContainer.innerHTML = '';
        [
            { label: 'Completed Projects', value: data.stats.projects },
            { label: 'Client Satisfaction', value: data.stats.satisfaction },
            { label: 'Years Experience', value: data.stats.experience },
            { label: 'Avg. Response Time', value: data.stats.response }
        ].forEach(stat => {
            const div = document.createElement('div');
            div.innerHTML = `<div class="stat-value">${stat.value}</div><div class="stat-label">${stat.label}</div>`;
            statsContainer.appendChild(div);
        });
    }

    const educationContainer = document.getElementById('freelancer-education');
    if (educationContainer) {
        educationContainer.innerHTML = '';
        data.education.forEach(item => {
            const div = document.createElement('div');
            div.className = 'education-item';
            div.innerHTML = `<h4>${item.title}</h4><p>${item.meta}</p>`;
            educationContainer.appendChild(div);
        });
    }

    const reviewsContainer = document.getElementById('freelancer-reviews');
    if (reviewsContainer) {
        reviewsContainer.innerHTML = '';
        data.reviews.forEach(review => {
            const wrapper = document.createElement('div');
            wrapper.className = 'review-item';
            wrapper.innerHTML = `
                <div class="flex flex-between mb-2">
                    <div>
                        <strong>${review.name}</strong>
                        <div class="rating"><span class="stars">★★★★★</span></div>
                    </div>
                    <span class="review-time">${review.time}</span>
                </div>
                <p>${review.text}</p>
            `;
            reviewsContainer.appendChild(wrapper);
        });
        const heading = document.getElementById('freelancer-review-count');
        if (heading) heading.textContent = `Reviews (${data.reviewCount})`;
    }
}

function populateJobPage() {
    if (document.body.dataset.page !== 'job-details') return;
    const slug = getQueryParam('job', 'react-ecommerce');
    const data = jobsData[slug] || jobsData['react-ecommerce'];

    document.title = `${data.title} - Job Details | FreelanceHub`;
    const breadcrumb = document.getElementById('job-breadcrumb');
    if (breadcrumb) breadcrumb.textContent = data.title;

    const jobTitle = document.getElementById('job-title');
    if (jobTitle) jobTitle.textContent = data.title;

    const statusText = document.getElementById('job-status');
    if (statusText) statusText.textContent = data.status;

    const statusBadge = document.getElementById('job-status-badge');
    if (statusBadge) {
        statusBadge.textContent = data.status;
        statusBadge.className = `badge ${data.status.toLowerCase() === 'active' ? 'badge-success' : 'badge-secondary'}`;
    }

    const tagsContainer = document.getElementById('job-tags');
    if (tagsContainer) {
        tagsContainer.innerHTML = '';
        data.tags.forEach(tag => {
            const badge = document.createElement('span');
            badge.className = 'badge badge-primary';
            badge.textContent = tag;
            tagsContainer.appendChild(badge);
        });
    }

    const metaContainer = document.getElementById('job-meta');
    if (metaContainer) {
        metaContainer.innerHTML = '';
        [
            { icon: '📍', value: data.meta.location },
            { icon: '💰', value: data.meta.budget },
            { icon: '⏱️', value: data.meta.duration },
            { icon: '📅', value: data.meta.posted }
        ].forEach(item => {
            const span = document.createElement('span');
            span.innerHTML = `${item.icon} <strong>${item.value}</strong>`;
            metaContainer.appendChild(span);
        });
    }

    const descriptionContainer = document.getElementById('job-description');
    if (descriptionContainer) {
        descriptionContainer.innerHTML = '';
        data.description.forEach(text => {
            const p = document.createElement('p');
            p.textContent = text;
            descriptionContainer.appendChild(p);
        });
    }

    const scopeContainer = document.getElementById('job-scope');
    if (scopeContainer) {
        scopeContainer.innerHTML = '<h2>Project Scope</h2>';
        const list = document.createElement('ul');
        list.className = 'check-list';
        list.style.marginTop = '1rem';
        data.scope.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            list.appendChild(li);
        });
        scopeContainer.appendChild(list);
    }

    const requirementsList = document.getElementById('job-requirements');
    if (requirementsList) {
        requirementsList.innerHTML = '';
        data.requirements.forEach(req => {
            const li = document.createElement('li');
            li.textContent = req;
            requirementsList.appendChild(li);
        });
    }

    const timelineEl = document.getElementById('job-timeline');
    if (timelineEl) {
        timelineEl.textContent = data.timeline;
    }

    const overviewContainer = document.getElementById('job-overview');
    if (overviewContainer) {
        overviewContainer.innerHTML = '';
        data.overview.forEach(item => {
            const row = document.createElement('div');
            row.className = 'job-overview-row';
            row.innerHTML = `<span>${item.label}</span><strong>${item.value}</strong>`;
            overviewContainer.appendChild(row);
        });
    }

    const clientAvatar = document.getElementById('job-client-avatar');
    if (clientAvatar) {
        clientAvatar.src = data.client.avatar;
        clientAvatar.alt = data.client.name;
    }
    const clientName = document.getElementById('job-client-name');
    if (clientName) clientName.textContent = data.client.name;
    const clientLocation = document.getElementById('job-client-location');
    if (clientLocation) clientLocation.textContent = data.client.location;
    const clientRating = document.getElementById('job-client-rating');
    if (clientRating) {
        clientRating.innerHTML = `<span class="stars">★★★★★</span><span>${data.client.rating.toFixed(1)} (${data.client.reviewCount} reviews)</span>`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    populateCategoriesPage();
    populateServicePage();
    populateFreelancerPage();
    populateJobPage();
});
