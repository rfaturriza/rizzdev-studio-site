export type ProductCategory = 'developer-tools' | 'saas' | 'mobile';

export interface StudioProfile {
	name: string;
	operator: string;
	location: string;
	email: string;
	domain: string;
	githubUrl: string;
	playStoreDevUrl: string;
	appStoreDevUrl: string;
	adMobLine: string;
	nexvDocsUrl: string;
	nexvRepoUrl: string;
	nexvRelayUrl: string;
	effectiveDate: string;
}

export const STUDIO: StudioProfile = {
	name: 'RizzDev Studio',
	operator: 'Rizky Faturriza',
	location: 'Indonesia',
	email: 'me@rfaturriza.my.id',
	domain: 'https://rfaturriza.my.id',
	githubUrl: 'https://github.com/rfaturriza',
	playStoreDevUrl:
		'https://play.google.com/store/apps/dev?id=5974850686775504930&hl=en',
	appStoreDevUrl:
		'https://apps.apple.com/pl/developer/rizky-faturriza/id1783565763',
	adMobLine: 'google.com, pub-2622910246074431, DIRECT, f08c47fec0942fa0',
	nexvDocsUrl: 'https://rfaturriza.github.io/nexv-cli/',
	nexvRepoUrl: 'https://github.com/rfaturriza/nexv-cli',
	nexvRelayUrl: 'https://relay.rfaturriza.my.id',
	effectiveDate: 'December 19, 2026',
};

export interface StudioProduct {
	slug: string;
	name: string;
	category: ProductCategory;
	kindLabel: string;
	tagline: string;
	description: string;
	screenshot: string;
	screenshotAlt: string;
	screenshotWidth: number;
	screenshotHeight: number;
	primaryUrl: string;
	primaryLabel: string;
	secondaryUrl?: string;
	secondaryLabel?: string;
	pricingUrl: string;
	pricingSummary: string;
	externalPrimary?: boolean;
	highlights: string[];
}

export const FLAGSHIP_PRODUCTS: StudioProduct[] = [
	{
		slug: 'nexv',
		name: 'NEXV CLI v1.2.0',
		category: 'developer-tools',
		kindLabel: 'Developer Tool & Cloud Relay',
		tagline: 'Zero-knowledge secret manager, Post-Quantum sync & AI-agent firewall',
		description:
			'Single Rust binary that seals secrets locally with X25519 + ML-KEM-768 and Ed25519 + ML-DSA-65, guards subprocesses and MCP servers against leaks, and syncs via an optional zero-knowledge Cloudflare relay.',
		screenshot: '/images/products/nexv-cli.webp',
		screenshotAlt: 'NEXV CLI v1.2.0 dark terminal and Post-Quantum runtime dashboard screenshot',
		screenshotWidth: 1280,
		screenshotHeight: 800,
		primaryUrl: '/nexv',
		primaryLabel: 'Product & Pricing',
		secondaryUrl: 'https://rfaturriza.github.io/nexv-cli/',
		secondaryLabel: 'Docs & Live Demo',
		pricingUrl: '/nexv#pricing',
		pricingSummary: 'CLI & Free Relay $0 · Pro $9/mo · Team $29/mo',
		externalPrimary: false,
		highlights: [
			'Post-Quantum hybrid X25519 + ML-KEM-768 & Ed25519 + ML-DSA-65',
			'Local SQLite offline-first vault + CI/CD OIDC Policy Gate',
			'Opt-in zero-knowledge Cloudflare Workers + Durable Objects relay',
		],
	},
	{
		slug: 'asesmetra',
		name: 'Asesmetra',
		category: 'saas',
		kindLabel: 'Web SaaS · EdTech',
		tagline: 'Computer-Assisted Testing, Built for Scale',
		description:
			'Multi-tenant assessment infrastructure built for schools, universities, tryout providers, and independent learners with live exam delivery, question banks, and real-time scoring.',
		screenshot: '/images/products/asesmetra.webp',
		screenshotAlt: 'Asesmetra Computer-Assisted Testing multi-tenant SaaS homepage screenshot',
		screenshotWidth: 1280,
		screenshotHeight: 800,
		primaryUrl: 'https://asesmetra.vercel.app/',
		primaryLabel: 'Visit Asesmetra',
		secondaryUrl: 'https://asesmetra.vercel.app/#pricing',
		secondaryLabel: 'Asesmetra Pricing',
		pricingUrl: 'https://asesmetra.vercel.app/',
		pricingSummary: 'Separate plans on asesmetra.vercel.app (Free to Team/Enterprise)',
		externalPrimary: true,
		highlights: [
			'Multi-tenant workspaces for institutions and tryout organizers',
			'Timed exam runner, automated grading, and result analytics',
			'Independent SaaS subscription billing managed directly on Asesmetra',
		],
	},
	{
		slug: 'kualivo',
		name: 'Kualivo',
		category: 'saas',
		kindLabel: 'Web SaaS · Hospitality & POS',
		tagline: 'Digital Menu & QR Ordering Platform',
		description:
			'Create QR-based digital menus with integrated dine-in and take-away ordering, accepting payments via QRIS, e-wallets, and cards without requiring guests to install an app.',
		screenshot: '/images/products/kualivo.webp',
		screenshotAlt: 'Kualivo digital QR menu and restaurant ordering SaaS screenshot',
		screenshotWidth: 1280,
		screenshotHeight: 800,
		primaryUrl: 'https://kualivo.vercel.app/',
		primaryLabel: 'Visit Kualivo',
		secondaryUrl: 'https://kualivo.vercel.app/#pricing',
		secondaryLabel: 'Kualivo Pricing',
		pricingUrl: 'https://kualivo.vercel.app/',
		pricingSummary: 'Separate plans on kualivo.vercel.app (Free to Business/Enterprise)',
		externalPrimary: true,
		highlights: [
			'Instant QR table menus with zero app downloads required',
			'Supports dine-in & take-away workflows and multi-outlet management',
			'Independent merchant subscription plans published directly on Kualivo',
		],
	},
];

export interface MobileAppItem {
	slug: string;
	name: string;
	kind: 'Game' | 'App';
	bundleId: string;
	tagline: string;
	featureImage: string;
	iconImage: string;
	webUrl: string;
	appStoreUrl: string;
	appStoreListingLive: boolean;
	playStoreUrl: string;
	playListingLive: boolean;
}

const RAW_MOBILE_APPS: Omit<MobileAppItem, 'featureImage' | 'iconImage'>[] = [
	{
		slug: 'blockpulse',
		name: 'BlockPulse',
		kind: 'Game',
		bundleId: 'com.rizzdev.blockpulse',
		tagline: 'Tactile neon block puzzle with daily global seeds.',
		webUrl: 'https://blockpulse-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848011430',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=com.rizzdev.blockpulse',
		playListingLive: true,
	},
	{
		slug: 'mergedrop',
		name: 'MergeDrop',
		kind: 'Game',
		bundleId: 'com.rizzdev.mergedrop',
		tagline: 'Juicy cosmic physics orb dropper and merge puzzle.',
		webUrl: 'https://mergedrop-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848012409',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=com.rizzdev.mergedrop',
		playListingLive: true,
	},
	{
		slug: 'prismsort',
		name: 'PrismSort',
		kind: 'Game',
		bundleId: 'com.rizzdev.prismsort',
		tagline: 'Serene ASMR crystalline liquid and prism color sorter.',
		webUrl: 'https://prismsort-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848012720',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=com.rizzdev.prismsort',
		playListingLive: true,
	},
	{
		slug: 'reflexlab',
		name: 'ReflexLab',
		kind: 'Game',
		bundleId: 'com.rizzdev.reflexlab',
		tagline: 'Millisecond reflex, timing, and accuracy benchmarks.',
		webUrl: 'https://reflexlab-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848012946',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=com.rizzdev.reflexlab',
		playListingLive: true,
	},
	{
		slug: 'spywave',
		name: 'SpyWave',
		kind: 'Game',
		bundleId: 'com.rizzdev.spywave',
		tagline: 'Pass-and-play party impostor and undercover word game.',
		webUrl: 'https://spywave-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848013364',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=com.rizzdev.spywave',
		playListingLive: true,
	},
	{
		slug: 'focusbloom',
		name: 'FocusBloom',
		kind: 'App',
		bundleId: 'com.rizzdev.focusbloom',
		tagline: 'Aesthetic Pomodoro timer with ambient audio and terrarium.',
		webUrl: 'https://focusbloom-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848014219',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=com.rizzdev.focusbloom',
		playListingLive: true,
	},
	{
		slug: 'gridstreak',
		name: 'GridStreak',
		kind: 'App',
		bundleId: 'com.rizzdev.gridstreak',
		tagline: 'Minimalist heatmap habit tracker and yearly poster maker.',
		webUrl: 'https://gridstreak-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848014654',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/dev?id=5974850686775504930&hl=en',
		playListingLive: false,
	},
	{
		slug: 'fingerspin',
		name: 'FingerSpin',
		kind: 'App',
		bundleId: 'com.rizzdev.fingerspin',
		tagline: 'Multi-touch finger chooser and shareable spin wheel.',
		webUrl: 'https://fingerspin-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848014883',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/dev?id=5974850686775504930&hl=en',
		playListingLive: false,
	},
	{
		slug: 'driftsleep',
		name: 'DriftSleep',
		kind: 'App',
		bundleId: 'com.rizzdev.driftsleep',
		tagline: 'Offline multi-layer sleep noise mixer and smart fade timer.',
		webUrl: 'https://driftsleep-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/pl/developer/rizky-faturriza/id1783565763',
		appStoreListingLive: false,
		playStoreUrl:
			'https://play.google.com/store/apps/dev?id=5974850686775504930&hl=en',
		playListingLive: false,
	},
	{
		slug: 'auradeck',
		name: 'AuraDeck',
		kind: 'App',
		bundleId: 'com.rizzdev.auradeck',
		tagline: 'Procedural gradient wallpaper, quote card & countdown studio.',
		webUrl: 'https://auradeck-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848015693',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/dev?id=5974850686775504930&hl=en',
		playListingLive: false,
	},
];

export const MOBILE_APPS: MobileAppItem[] = RAW_MOBILE_APPS.map((item) => ({
	...item,
	featureImage: `/images/apps/${item.slug}-feature.webp`,
	iconImage: `/images/apps/${item.slug}-icon.webp`,
}));

export interface NexvTier {
	id: 'offline' | 'free' | 'pro' | 'team';
	name: string;
	badge: string;
	monthlyPrice: string;
	annualPrice: string;
	annualNote: string;
	description: string;
	commitsLimit: string;
	storageLimit: string;
	invitesLimit: string;
	noncesLimit: string;
	features: string[];
	highlighted?: boolean;
	ctaLabel: string;
	ctaHref: string;
}

export const NEXV_TIERS: NexvTier[] = [
	{
		id: 'offline',
		name: 'Local Offline',
		badge: 'Default',
		monthlyPrice: '$0',
		annualPrice: '$0',
		annualNote: 'Forever free · Open source (MIT / Apache-2.0)',
		description:
			'Local-first encrypted vault in SQLite + OS Keyring with zero cloud connection required.',
		commitsLimit: 'Unlimited (local)',
		storageLimit: 'Unlimited local disk',
		invitesLimit: 'N/A',
		noncesLimit: 'N/A',
		features: [
			'AES-256-GCM secrets + Argon2id Recovery Kit',
			'Post-Quantum v2-pq-hybrid key wrapping',
			'AI-agent redaction guard & nexv mcp-proxy',
			'Tamper-evident local BLAKE3 + Ed25519/ML-DSA-65 audit log',
		],
		ctaLabel: 'Install CLI',
		ctaHref: '#quickstart',
	},
	{
		id: 'free',
		name: 'Hosted Free Tier',
		badge: 'Zero-Knowledge Relay',
		monthlyPrice: '$0',
		annualPrice: '$0',
		annualNote: 'No card required · Compact anytime via nexv vault compact',
		description:
			'Opt-in hosted encrypted team sync on relay.rfaturriza.my.id with Edge WAF protection.',
		commitsLimit: '250 / env',
		storageLimit: '5 MiB / env',
		invitesLimit: '64 pending / env',
		noncesLimit: '10,000 window',
		features: [
			'Multi-device PQ pairing & signed delta sync',
			'GitHub / GitLab / K8s OIDC Policy Gate',
			'Automatic compaction hint in nexv doctor (>= 80%)',
			'4 MiB max packet & 120 req/min/IP Edge WAF',
		],
		ctaLabel: 'Use Free Relay',
		ctaHref: '#quickstart',
	},
	{
		id: 'pro',
		name: 'Hosted Pro',
		badge: 'Most Popular',
		monthlyPrice: '$9',
		annualPrice: '$90',
		annualNote: '$7.50/mo billed annually (~17% off)',
		description:
			'20x larger sync history and 10x storage quota per project/environment for active indie teams.',
		commitsLimit: '5,000 / env',
		storageLimit: '50 MiB / env',
		invitesLimit: '256 pending / env',
		noncesLimit: '50,000 window',
		highlighted: true,
		features: [
			'Zero-knowledge D1 entitlement keyed only on opaque project_id',
			'20x commit headroom & 10x encrypted blob storage per env',
			'Zero PII or plaintext stored on RizzDev Studio relay infrastructure',
			'14-day direct web subscription refund guarantee',
		],
		ctaLabel: 'Request Pro Activation',
		ctaHref:
			'mailto:me@rfaturriza.my.id?subject=NEXV%20Cloud%20Relay%20Pro%20Plan%20($9/mo)',
	},
	{
		id: 'team',
		name: 'Hosted Team',
		badge: 'Organization Scale',
		monthlyPrice: '$29',
		annualPrice: '$290',
		annualNote: '$24.17/mo billed annually (~17% off)',
		description:
			'High-throughput CI/CD OIDC capacity and 25,000 commits per scope for multi-env engineering orgs.',
		commitsLimit: '25,000 / env',
		storageLimit: '250 MiB / env',
		invitesLimit: '512 pending / env',
		noncesLimit: '100,000 window',
		features: [
			'100x Free commit quota & 50x encrypted storage per scope',
			'512 device invitations & 100,000 replay nonce window',
			'Priority onboarding support via me@rfaturriza.my.id',
			'Self-host parity with open-source cloud/cf-relay/',
		],
		ctaLabel: 'Request Team Activation',
		ctaHref:
			'mailto:me@rfaturriza.my.id?subject=NEXV%20Cloud%20Relay%20Team%20Plan%20($29/mo)',
	},
];
