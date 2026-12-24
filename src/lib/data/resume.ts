export const profile = {
	name: 'Tawsif Rahman Shopnil',
	firstName: 'Tawsif',
	role: 'Full-Stack Developer & Forward Deployed Engineer',
	roles: [
		'Full-Stack Developer',
		'Forward Deployed Engineer',
		'LLM Application Developer',
		'Flutter, React & Laravel Developer'
	],
	location: 'Dhaka, Bangladesh',
	email: 'tawsif.rahman.shopnil@gmail.com',
	website: 'https://tawsifrahmanshopnil.com',
	summary:
		'Full-stack developer and forward deployed engineer with 2+ years of professional experience shipping mobile, web, and backend systems with Flutter, React, Laravel, and Node.js for restaurants, healthcare, securities, and field sales. I have also designed, built, and published three apps on my own, with LLM features that range from cloud APIs to a model running on the device.',
	resumeUrl: '/TRSCV.pdf',
	socials: {
		github: 'https://github.com/tawsif-rahman-shopnil',
		linkedin: 'https://www.linkedin.com/in/iamtawsif',
		youtube: 'https://www.youtube.com/TawsifRahmanShopnilYT',
		facebook: 'https://www.facebook.com/tawsif.r.shopnil'
	}
};

export const stats = [
	{ value: 2, suffix: '+', label: 'Years of experience' },
	{ value: 8, suffix: '+', label: 'Apps live on App Store & Play' },
	{ value: 10, suffix: '+', label: 'Products shipped to production' },
	{ value: 10, suffix: '', label: 'Securities firms on ZAB BOT' }
];

export interface ExperienceItem {
	title: string;
	company: string;
	location: string;
	period: string;
	type: string;
	highlights: string[];
	tech: string[];
}

export const experience: ExperienceItem[] = [
	{
		title: 'Junior Software Engineer',
		company: 'Orange Solutions Ltd.',
		location: 'Dhaka, Bangladesh',
		period: 'Mar 2024 — Present',
		type: 'On-site · Full-time',
		highlights: [
			'Contributed to UniDash, a multi-vendor restaurant ordering platform — developed the UniDash 360 website and solely built the rider delivery Flutter app, the real-time order display system for TV/kitchen screens, the web admin panel, and the Node.js menu-sync microservice.',
			'Collaborated on the KIOSK self-ordering Flutter app (live at Station by Chef’s Table), the customer Flutter app, and the Laravel REST backend.',
			'Delivered Amar Mahallah — a hyperlocal marketplace connecting neighborhood vendors with local customers via proximity matching.',
			'Built My Gazi for Gazi Group: Territory Sales Officer tracking, secondary sales reporting, payroll, leave, and attendance modules. Worked on the Petronas Sales Force app for the same field-sales workflow.',
			'Worked on ZAB Prottoy and ZAB BOT, view-only investor apps for First Capital Securities and 10 other securities firms.',
			'Built the Enterprise Bill Tracking System (Laravel + React) from scratch — procurement management tracking POs, GRNs, and SRNs.',
			'Fully developed eJOTNO end-to-end — a healthcare platform connecting users with verified doctors and caregivers.',
			'Improved backend query performance via MySQL indexing; supported Docker-based CI/CD pipelines and AWS RDS configuration.'
		],
		tech: ['Flutter', 'React', 'Laravel', 'Node.js', 'MySQL', 'Docker', 'AWS']
	},
	{
		title: 'Software Development Intern',
		company: 'Orange Solutions Ltd.',
		location: 'Dhaka, Bangladesh',
		period: 'Jan 2024 — Mar 2024',
		type: 'On-site',
		highlights: [
			'Built the complete Laravel + React admin panel for Courtside Bangladesh — venue, event, booking, and ticketing management with RBAC.',
			'Contributed to the Flutter user booking app and the Flutter Cashier POS app.',
			'Contributed to debugging, performance optimization, and backend improvements across internal products.'
		],
		tech: ['Laravel', 'React', 'Flutter', 'RBAC']
	},
	{
		title: 'Junior Software Engineer (Contract)',
		company: 'Swinroll Network Technologies Co., Ltd.',
		location: 'Hangzhou, China',
		period: 'Jul 2023 — Jan 2024',
		type: 'Remote · Contract',
		highlights: [
			'Developed and published Flutter and native Android applications to the Google Play Store.',
			'Built React admin dashboards backed by Laravel REST APIs; integrated Firebase authentication and push notifications.',
			'Automated build and deploy workflows via Docker and GitHub Actions CI/CD.'
		],
		tech: ['Flutter', 'Android', 'React', 'Laravel', 'Firebase', 'GitHub Actions']
	}
];

export interface Project {
	name: string;
	tagline: string;
	description: string;
	tech: string[];
	appStore?: string;
	playStore?: string;
	website?: string;
	page?: string;
	github?: string;
	featured?: boolean;
	badge?: string;
	/** Device images in static/images/screens, front phone last */
	screens?: string[];
	/** The screen is a desktop window rather than a phone */
	wide?: boolean;
	/** Accent colour behind the devices */
	accent?: string;
}

export const independentApps: Project[] = [
	{
		name: 'Pocket Hishab',
		screens: ['pocket-hishab-2', 'pocket-hishab-3', 'pocket-hishab-1'],
		accent: '#22c55e',
		tagline: 'AI-Powered Personal Finance App',
		description:
			'A personal finance app that turns bKash, Nagad, Rocket, and bank SMS into structured transactions, using Gemini with a rule-based parser as fallback. Unclear entries wait for user review. Also includes AI spending insights, wallets, budgets, a saving score, and biometric app lock.',
		tech: ['Flutter', 'Supabase', 'Gemini AI'],
		appStore: 'https://apps.apple.com/us/app/pocket-hishab/id6759366572',
		playStore: 'https://play.google.com/store/apps/details?id=com.mtrs.pocket_hishab',
		page: '/apps/pocket-hishab/',
		featured: true,
		badge: 'Independent · Live on both stores'
	},
	{
		name: 'HabitUp: Habit Tracker',
		screens: ['habitup-2', 'habitup-3', 'habitup-1'],
		accent: '#a3c63a',
		tagline: 'Small habits. A fuller life.',
		description:
			'Independently built and published a habit tracker with flexible daily planning, focus timers, and a Rescue Ladder for smaller steps or planned rest days. Tracks consistency, streaks, and full versus starter efforts across 7, 30, and 90 days, with alarms, quiet hours, and accountability mates. An opt-in AI Mate runs an LLM behind a Supabase Edge Function.',
		tech: ['Flutter', 'Supabase', 'Edge Functions', 'LLM'],
		playStore: 'https://play.google.com/store/apps/details?id=com.mtrs.habit_ai',
		page: '/apps/habitup/',
		featured: true,
		badge: 'Independent · Live on Google Play'
	},
	{
		name: 'Decode',
		screens: ['decode-1', 'decode-3', 'decode-2'],
		accent: '#8b7bff',
		tagline: 'Private, On-Device AI',
		description:
			'Analyzes texts, chat screenshots, and everyday situations with Gemma 4 running on the phone through llama.cpp, so analysis needs no cloud AI. The model download is pinned to an exact version and verified by SHA-256, and saved history is encrypted. It separates facts from assumptions instead of guessing.',
		tech: ['Flutter', 'Gemma 4', 'llama.cpp', 'SQLCipher'],
		playStore: 'https://play.google.com/store/apps/details?id=com.mtrs.decode',
		page: '/apps/decode/',
		featured: true,
		badge: 'Independent · Live on Google Play'
	}
];

export const projects: Project[] = [
	{
		name: 'TourifyX',
		screens: ['tourifyx-2', 'tourifyx-1'],
		accent: '#d9a24a',
		tagline: 'Travel Marketplace & Tour Booking',
		description:
			'Built end-to-end with a Flutter traveler app, React admin panel, and Node.js + Prisma API. Connects travelers with curated local and international tours and verified agencies, with destination, budget, duration, and mood filters, detailed itineraries and reviews, local wishlists, phone OTP sign-in, booking management, custom tour requests, and travel notifications.',
		tech: ['Flutter', 'React', 'Node.js', 'Prisma', 'MySQL'],
		appStore: 'https://apps.apple.com/us/app/wandernest/id6785061278',
		playStore: 'https://play.google.com/store/apps/details?id=com.binaryans.wandernest'
	},
	{
		name: 'UniDash',
		screens: ['unidash-2', 'unidash-1'],
		accent: '#6d3bff',
		tagline: 'Multi-Vendor Restaurant Ordering Platform',
		description:
			'Developed the UniDash 360 website and solely built the rider delivery app, real-time order display for TV/kitchen screens, web admin panel, and Node.js menu-sync microservice. Collaborated on the KIOSK app, customer app, and Laravel backend. The customer app is live on the App Store and Google Play.',
		tech: ['Flutter', 'React', 'Laravel', 'Node.js'],
		website: 'https://unidash360.com/',
		appStore: 'https://apps.apple.com/us/app/unidash-360/id6806720093',
		playStore: 'https://play.google.com/store/apps/details?id=com.unidash360byOSL.unidash_app'
	},
	{
		name: 'Amar Mahallah',
		screens: ['amar-mahallah-4', 'amar-mahallah-1'],
		accent: '#10b46a',
		tagline: 'Hyperlocal Marketplace',
		description:
			'Neighborhood vendor discovery with proximity matching; shared API across mobile and web; full cart, auth, and order management flows.',
		tech: ['Flutter', 'Laravel', 'React'],
		appStore: 'https://apps.apple.com/ng/app/amar-mahallah/id6737305293',
		playStore: 'https://play.google.com/store/apps/details?id=com.amar_mahallah.amar_mahallah'
	},
	{
		name: 'Courtside Bangladesh',
		screens: ['courtside-gaming', 'courtside-tickets'],
		accent: '#1f8a57',
		tagline: 'Sports & Dining Experience Zone',
		description:
			'Built the complete Laravel + React admin panel for venue, event, booking, and ticketing management with RBAC; contributed to the Flutter booking app and Cashier POS app.',
		tech: ['Flutter', 'Laravel', 'React'],
		appStore: 'https://apps.apple.com/us/app/courtside-bangladesh/id6476599293',
		playStore: 'https://play.google.com/store/apps/details?id=com.osl.courtside'
	},
	{
		name: 'My Gazi',
		screens: ['my-gazi-dashboard', 'my-gazi-home'],
		accent: '#2b8fe0',
		tagline: 'Sales & Workforce Management — Gazi Group',
		description:
			'Territory Sales Officer tracking, secondary sales reporting, payroll, leave, and attendance across Gazi Group’s full sales ecosystem.',
		tech: ['Flutter', 'Laravel'],
		appStore: 'https://apps.apple.com/us/app/gazi-sales/id6502892439',
		playStore: 'https://play.google.com/store/apps/details?id=com.osl.gazi_sales_app'
	},
	{
		name: 'eJOTNO',
		screens: ['ejotno-doctors', 'ejotno-home'],
		accent: '#3b82f6',
		tagline: 'Healthcare Platform',
		description:
			'Fully developed end-to-end: cross-platform Flutter app connecting users with verified doctors and caregivers; role-based secure workflows for patients, doctors, and admins.',
		tech: ['Flutter', 'Laravel'],
		appStore: 'https://apps.apple.com/us/app/ejotno/id6741751239',
		playStore: 'https://play.google.com/store/apps/details?id=com.osl.ejotno'
	},
	{
		name: 'Enterprise Bill Tracking',
		screens: ['bill-window'],
		wide: true,
		accent: '#f0602b',
		tagline: 'Procurement Management',
		description:
			'Fully built from scratch; tracks Purchase Orders, Goods Received Notes, and Stock Return Notes across supply chain operations.',
		tech: ['Laravel', 'React']
	},
	{
		name: 'ZAB Prottoy',
		screens: ['zab-market', 'zab-stock'],
		accent: '#2f9e78',
		tagline: 'Investor App — First Capital Securities Ltd.',
		description:
			'View-only investor app with portfolio and ledger reports, daily share prices, and candlestick price charts.',
		tech: ['Flutter', 'REST API'],
		playStore: 'https://play.google.com/store/apps/details?id=com.osl.bot'
	},
	{
		name: 'ZAB BOT',
		screens: ['zab-dashboard', 'zab-market'],
		accent: '#e8793a',
		tagline: 'Investor App for Securities Firms',
		description:
			'The same investor platform for other brokerages, used by 10 securities firms: portfolio, ledger, client charts, and market prices in one view-only app.',
		tech: ['Flutter', 'REST API'],
		playStore: 'https://play.google.com/store/apps/details?id=com.osl.oslzabbot'
	},
	{
		name: 'Petronas Sales Force',
		screens: ['petronas-dashboard', 'petronas-home'],
		accent: '#0fb3a0',
		tagline: 'Field Sales — Petronas Lubricants, Bangladesh',
		description:
			'Sales force app for field teams and their approvers: customer orders, targets, deposits, attendance, and leave.',
		tech: ['Flutter', 'REST API'],
		playStore: 'https://play.google.com/store/apps/details?id=com.osl.petronas_project'
	},
	{
		name: 'Orange MPOS',
		screens: ['pos-window'],
		wide: true,
		accent: '#f0762b',
		tagline: 'Cloud Web POS & Android POS',
		description:
			'Restaurant web POS with table orders, kitchen order tickets, item management, and cash or card payment, plus a Flutter POS client for Sunmi hardware synchronized over REST.',
		tech: ['PHP', 'JavaScript', 'SQL Server', 'Flutter']
	}
];

export const skillCategories = [
	{
		title: 'AI & LLMs',
		skills: ['Gemini API', 'OpenAI API', 'Groq', 'On-device Gemma (llama.cpp)', 'Structured extraction', 'Claude Code']
	},
	{
		title: 'Frontend',
		skills: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'SvelteKit', 'React Query', 'Zustand', 'Context API']
	},
	{
		title: 'Mobile',
		skills: ['Flutter', 'Dart', 'Riverpod', 'Provider', 'Firebase Cloud Messaging', 'Google Play & App Store publishing']
	},
	{
		title: 'Backend & APIs',
		skills: ['Node.js', 'Express', 'PHP', 'Laravel', 'Python', 'FastAPI', 'REST', 'Socket.IO', 'Supabase Edge Functions']
	},
	{
		title: 'Databases',
		skills: ['MySQL', 'SQL Server', 'PostgreSQL (Supabase)', 'Prisma', 'SQLite', 'Query optimization', 'Indexing']
	},
	{
		title: 'Auth & Security',
		skills: ['JWT', 'OAuth sign-in', 'Supabase Auth', 'RBAC']
	},
	{
		title: 'DevOps',
		skills: ['Git', 'Docker', 'GitHub Actions CI/CD', 'AWS (S3, RDS)']
	}
];

export const education = {
	degree: 'B.Sc. in Computer Science and Engineering',
	institution: 'Bangladesh Army International University of Science and Technology (BAIUST)',
	year: '2024',
	coursework: ['Data Structures & Algorithms', 'Database Systems', 'Software Engineering', 'OOP']
};

export interface Certification {
	name: string;
	issuer: 'HackerRank' | 'Coursera' | 'Udemy';
	issued: string;
	summary: string;
	url: string;
}

export const certifications: Certification[] = [
	{
		name: 'SQL (Advanced)',
		issuer: 'HackerRank',
		issued: '3 Apr 2023',
		summary: 'Query optimization, data modeling, indexing, window functions, and pivots in SQL.',
		url: 'https://www.hackerrank.com/certificates/7f57fc237793'
	},
	{
		name: 'SQL (Intermediate)',
		issuer: 'HackerRank',
		issued: '2 Apr 2023',
		summary: 'Complex joins, unions, and sub-queries.',
		url: 'https://www.hackerrank.com/certificates/4f46fe164539'
	},
	{
		name: 'SQL (Basic)',
		issuer: 'HackerRank',
		issued: '23 Mar 2023',
		summary: 'Simple queries, relationships, and aggregators.',
		url: 'https://www.hackerrank.com/certificates/3fa42c1fd7c2'
	},
	{
		name: 'Python (Basic)',
		issuer: 'HackerRank',
		issued: '2 Apr 2023',
		summary:
			'Scalar types, operators and control flow, strings, collections and iteration, modularity, objects, and classes.',
		url: 'https://www.hackerrank.com/certificates/3f5082538be2'
	},
	{
		name: 'Foundations of User Experience (UX) Design',
		issuer: 'Coursera',
		issued: '3 Jun 2022',
		summary:
			'First course of the Google UX Design Certificate — empathizing with users, wireframes, prototypes, and usability testing.',
		url: 'https://coursera.org/share/676916cbc0e44c6eb63f4a1fd99daacb'
	},
	{
		name: 'Build a Full Website using WordPress',
		issuer: 'Coursera',
		issued: '9 Apr 2022',
		summary:
			'Guided project building a complete, user-friendly website with WordPress themes and plugins.',
		url: 'https://coursera.org/share/f6e0ff5b5a678b399716b07ef5a5c163'
	},
	{
		name: 'Graphic Design MasterClass — Photoshop, Illustrator, InDesign',
		issuer: 'Udemy',
		issued: '29 Nov 2021',
		summary:
			'Design theory — color, composition, layout, and grid systems — plus Photoshop, Illustrator, and InDesign workflows.',
		url: 'https://www.udemy.com/certificate/UC-e1c4d819-07ac-45d8-b270-ceeef9969cde'
	},
	{
		name: 'Programming for Everybody (Getting Started with Python)',
		issuer: 'Coursera',
		issued: '20 May 2021',
		summary:
			'University of Michigan course covering Python 3 programming fundamentals from “Python for Everybody”.',
		url: 'https://coursera.org/share/f2b846104f9cbfea3b59a390e94d4cf8'
	},
	{
		name: 'JavaScript, Bootstrap & PHP — Certification for Beginners',
		issuer: 'Udemy',
		issued: '27 Mar 2021',
		summary:
			'Front-end and back-end fundamentals: DOM manipulation with JavaScript, Bootstrap layouts, and PHP.',
		url: 'https://www.udemy.com/certificate/UC-ac6d8490-e6e6-4a3d-9d4f-34b33a30e29e'
	},
	{
		name: 'Master Git and GitHub — Beginner to Expert',
		issuer: 'Udemy',
		issued: '15 Apr 2023',
		summary:
			'Repositories, branching, merge techniques, conflict resolution, forking, and collaboration workflows.',
		url: 'https://www.udemy.com/certificate/UC-dea0ddcb-1f16-46e9-b558-f8d54748c21e'
	},
	{
		name: 'Introduction to Bash Shell Scripting',
		issuer: 'Coursera',
		issued: '15 Apr 2023',
		summary:
			'Bash fundamentals — everyday shell commands and a scripted directory backup and email project.',
		url: 'https://coursera.org/share/0319a0f873b93ef88408d27da63a7b96'
	}
];

export const leadership = [
	{ role: 'Joint Secretary', org: 'Computer Club (BAIUST)', period: '2022' },
	{ role: 'Vice President (Organizing)', org: 'Computer Club (BAIUST)', period: '2021 — 2022' }
];
