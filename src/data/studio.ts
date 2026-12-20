export type ProductCategory = 'developer-tools' | 'saas' | 'mobile';

export interface StudioProfile {
	name: string;
	taglineEn: string;
	taglineId: string;
	operator: string;
	location: string;
	email: string;
	domain: string;
	instagramHandle: string;
	instagramUrl: string;
	githubUrl: string;
	playStoreDevUrl: string;
	appStoreDevUrl: string;
	adMobLine: string;
	nexvDocsUrl: string;
	nexvPricingUrl: string;
	nexvRepoUrl: string;
	nexvRelayUrl: string;
	effectiveDate: string;
}

export const STUDIO: StudioProfile = {
	name: 'RizzDev Studio',
	taglineEn: 'Small apps. Sharp craft.',
	taglineId: 'Aplikasi kecil, kerjaan rapi.',
	operator: 'Rizky Faturriza',
	location: 'Jakarta, Indonesia',
	email: 'me@rfaturriza.my.id',
	domain: 'https://rfaturriza.my.id',
	instagramHandle: '@rizzdev_studio',
	instagramUrl: 'https://instagram.com/rizzdev_studio',
	githubUrl: 'https://github.com/rfaturriza',
	playStoreDevUrl:
		'https://play.google.com/store/apps/dev?id=5974850686775504930&hl=en',
	appStoreDevUrl:
		'https://apps.apple.com/pl/developer/rizky-faturriza/id1783565763',
	adMobLine: 'google.com, pub-2622910246074431, DIRECT, f08c47fec0942fa0',
	nexvDocsUrl: 'https://nexv.rfaturriza.my.id/',
	nexvPricingUrl: 'https://nexv.rfaturriza.my.id/pricing/',
	nexvRepoUrl: 'https://github.com/rfaturriza/nexv-cli',
	nexvRelayUrl: 'https://relay.rfaturriza.my.id',
	effectiveDate: 'December 20, 2026',
};

export interface BrandColorSpec {
	role: string;
	roleId: string;
	name: string;
	hex: string;
	rgb: string;
	cmyk: string;
	pantone: string;
	lightText: boolean;
}

export const BRAND_COLORS: BrandColorSpec[] = [
	{
		role: 'Surface',
		roleId: 'Permukaan Gelap',
		name: 'Ink',
		hex: '#0B0F1E',
		rgb: '11, 15, 30',
		cmyk: '63/50/0/88',
		pantone: 'Black 6 C',
		lightText: true,
	},
	{
		role: 'Surface 2',
		roleId: 'Kartu & Tile',
		name: 'Ink Raised',
		hex: '#151B31',
		rgb: '21, 27, 49',
		cmyk: '57/45/0/81',
		pantone: '2767 C',
		lightText: true,
	},
	{
		role: 'Primary',
		roleId: 'Primer Brand',
		name: 'Rizz Indigo',
		hex: '#5B5CF6',
		rgb: '91, 92, 246',
		cmyk: '63/63/0/4',
		pantone: '2725 C',
		lightText: true,
	},
	{
		role: 'Primary Text (Dark)',
		roleId: 'Teks Primer (Gelap)',
		name: 'Indigo Soft',
		hex: '#9395FF',
		rgb: '147, 149, 255',
		cmyk: '42/42/0/0',
		pantone: '2715 C',
		lightText: false,
	},
	{
		role: 'Secondary',
		roleId: 'Sekunder',
		name: 'Pulse Cyan',
		hex: '#22D3EE',
		rgb: '34, 211, 238',
		cmyk: '86/11/0/7',
		pantone: '311 C',
		lightText: false,
	},
	{
		role: 'Accent Spark',
		roleId: 'Aksen Spark (1x)',
		name: 'Spark Amber',
		hex: '#FFB020',
		rgb: '255, 176, 32',
		cmyk: '0/31/87/0',
		pantone: '1235 C',
		lightText: false,
	},
	{
		role: 'Light Surface',
		roleId: 'Permukaan Terang',
		name: 'Paper',
		hex: '#F6F5FF',
		rgb: '246, 245, 255',
		cmyk: '4/4/0/0',
		pantone: 'Cool Gray 1 C',
		lightText: false,
	},
	{
		role: 'Pastel Game',
		roleId: 'Pastel Game',
		name: 'Lavender',
		hex: '#E4E1FF',
		rgb: '228, 225, 255',
		cmyk: '11/12/0/0',
		pantone: '263 C',
		lightText: false,
	},
	{
		role: 'Text on Dark',
		roleId: 'Teks di Gelap',
		name: 'Mist',
		hex: '#E8EAF6',
		rgb: '232, 234, 246',
		cmyk: '6/5/0/4',
		pantone: 'Cool White',
		lightText: false,
	},
];

export interface StudioProduct {
	slug: string;
	name: string;
	category: ProductCategory;
	kindLabel: string;
	kindLabelId: string;
	tagline: string;
	taglineId: string;
	description: string;
	descriptionId: string;
	screenshot: string;
	screenshotAlt: string;
	screenshotWidth: number;
	screenshotHeight: number;
	primaryUrl: string;
	primaryLabel: string;
	primaryLabelId: string;
	secondaryUrl?: string;
	secondaryLabel?: string;
	secondaryLabelId?: string;
	pricingUrl: string;
	pricingSummary: string;
	pricingSummaryId: string;
	externalPrimary?: boolean;
	highlights: string[];
	highlightsId: string[];
}

export const FLAGSHIP_PRODUCTS: StudioProduct[] = [
	{
		slug: 'nexv',
		name: 'NEXV CLI v1.2.0',
		category: 'developer-tools',
		kindLabel: 'Dev Tool · Cloud Relay',
		kindLabelId: 'Dev Tool · Cloud Relay',
		tagline: 'Zero-knowledge secret manager, Post-Quantum sync & AI-agent firewall',
		taglineId: 'Manajer secret zero-knowledge, sinkronisasi Post-Quantum & firewall AI-agent',
		description:
			'Single Rust binary that seals secrets locally with X25519 + ML-KEM-768 and Ed25519 + ML-DSA-65, guards subprocesses against leaks, and syncs via an opt-in Cloudflare relay.',
		descriptionId:
			'Satu biner Rust untuk mengunci secret lokal dengan X25519 + ML-KEM-768 & Ed25519 + ML-DSA-65, melindungi subproses dari kebocoran, dan sinkronisasi opsional via relay Cloudflare.',
		screenshot: '/images/products/nexv-cli.webp',
		screenshotAlt:
			'NEXV CLI v1.2.0 dark terminal and Post-Quantum runtime dashboard screenshot',
		screenshotWidth: 1280,
		screenshotHeight: 800,
		primaryUrl: 'https://nexv.rfaturriza.my.id/',
		primaryLabel: 'Visit NEXV Web',
		primaryLabelId: 'Buka Web NEXV',
		secondaryUrl: 'https://nexv.rfaturriza.my.id/pricing/',
		secondaryLabel: 'NEXV Pricing',
		secondaryLabelId: 'Harga NEXV',
		pricingUrl: 'https://nexv.rfaturriza.my.id/pricing/',
		pricingSummary: 'CLI & Free Relay $0 · Pro $9/mo · Team $29/mo',
		pricingSummaryId: 'CLI & Relay Gratis $0 · Pro $9/bln · Team $29/bln',
		externalPrimary: true,
		highlights: [
			'Post-Quantum hybrid X25519 + ML-KEM-768 & Ed25519 + ML-DSA-65',
			'Local SQLite offline-first vault + CI/CD OIDC Policy Gate',
			'Opt-in zero-knowledge Cloudflare Workers + Durable Objects relay',
		],
		highlightsId: [
			'Kriptografi hybrid Post-Quantum X25519 + ML-KEM-768 & Ed25519 + ML-DSA-65',
			'Vault SQLite lokal offline-first + Policy Gate OIDC untuk CI/CD',
			'Relay zero-knowledge opsional di Cloudflare Workers + Durable Objects',
		],
	},
	{
		slug: 'asesmetra',
		name: 'Asesmetra',
		category: 'saas',
		kindLabel: 'Web SaaS · EdTech',
		kindLabelId: 'Web SaaS · EdTech',
		tagline: 'Computer-Assisted Testing, Built for Scale',
		taglineId: 'Platform Ujian Online & CAT Siap Skala Besar',
		description:
			'Multi-tenant assessment infrastructure built for schools, universities, tryout providers, and independent learners with live exam delivery, question banks, and real-time scoring.',
		descriptionId:
			'Infrastruktur ujian online multi-tenant untuk sekolah, kampus, penyedia tryout, dan peserta mandiri dengan bank soal, pengawasan ujian, dan penilaian otomatis.',
		screenshot: '/images/products/asesmetra.webp',
		screenshotAlt:
			'Asesmetra Computer-Assisted Testing multi-tenant SaaS homepage screenshot',
		screenshotWidth: 1280,
		screenshotHeight: 800,
		primaryUrl: 'https://asesmetra.vercel.app/',
		primaryLabel: 'Visit Asesmetra',
		primaryLabelId: 'Buka Asesmetra',
		secondaryUrl: 'https://asesmetra.vercel.app/pricing',
		secondaryLabel: 'Asesmetra Pricing',
		secondaryLabelId: 'Harga Asesmetra',
		pricingUrl: 'https://asesmetra.vercel.app/pricing',
		pricingSummary: 'Separate plans on asesmetra.vercel.app (Free to Team/Enterprise)',
		pricingSummaryId: 'Paket terpisah di asesmetra.vercel.app (Gratis hingga Enterprise)',
		externalPrimary: true,
		highlights: [
			'Multi-tenant workspaces for institutions and tryout organizers',
			'Timed exam runner, automated grading, and result analytics',
			'Independent SaaS subscription billing managed directly on Asesmetra',
		],
		highlightsId: [
			'Workspace multi-tenant untuk sekolah, kampus, dan lembaga tryout',
			'Timer ujian presisi, koreksi otomatis, dan analitik nilai real-time',
			'Paket langganan terpisah dan dikelola langsung di Asesmetra',
		],
	},
	{
		slug: 'kualivo',
		name: 'Kualivo',
		category: 'saas',
		kindLabel: 'Web SaaS · Hospitality',
		kindLabelId: 'Web SaaS · F&B & Kasir',
		tagline: 'Digital Menu & QR Ordering Platform',
		taglineId: 'Platform Menu Digital & Pemesanan QR Meja',
		description:
			'Create QR-based digital menus with integrated dine-in and take-away ordering, accepting payments via QRIS, e-wallets, and cards without requiring guests to install an app.',
		descriptionId:
			'Buat menu QR interaktif untuk dine-in dan take-away dengan dukungan pembayaran QRIS, e-wallet, dan kartu — tamu langsung pesan tanpa instal aplikasi.',
		screenshot: '/images/products/kualivo.webp',
		screenshotAlt: 'Kualivo digital QR menu and restaurant ordering SaaS screenshot',
		screenshotWidth: 1280,
		screenshotHeight: 800,
		primaryUrl: 'https://kualivo.vercel.app/',
		primaryLabel: 'Visit Kualivo',
		primaryLabelId: 'Buka Kualivo',
		secondaryUrl: 'https://kualivo.vercel.app/#pricing',
		secondaryLabel: 'Kualivo Pricing',
		secondaryLabelId: 'Harga Kualivo',
		pricingUrl: 'https://kualivo.vercel.app/',
		pricingSummary: 'Separate plans on kualivo.vercel.app (Free to Business/Enterprise)',
		pricingSummaryId: 'Paket terpisah di kualivo.vercel.app (Gratis hingga Enterprise)',
		externalPrimary: true,
		highlights: [
			'Instant QR table menus with zero app downloads required',
			'Supports dine-in & take-away workflows and multi-outlet management',
			'Independent merchant subscription plans published directly on Kualivo',
		],
		highlightsId: [
			'Menu QR meja instan tanpa perlu instal aplikasi tambahan',
			'Dukung alur dine-in, take-away, dan pengelolaan banyak cabang',
			'Paket langganan merchant terpisah dan dipublikasikan langsung di Kualivo',
		],
	},
];

export interface MobileAppItem {
	slug: string;
	name: string;
	pillar: 'games' | 'apps';
	kind: 'Game' | 'App';
	bundleId: string;
	tagline: string;
	taglineId: string;
	featureImage: string;
	iconImage: string;
	webUrl: string;
	appStoreUrl: string;
	appStoreListingLive: boolean;
	playStoreUrl: string;
	playListingLive: boolean;
}

const RAW_GAME_APPS: Omit<MobileAppItem, 'featureImage' | 'iconImage' | 'pillar' | 'kind'>[] = [
	{
		slug: 'blockpulse',
		name: 'BlockPulse',
		bundleId: 'com.rizzdev.blockpulse',
		tagline: 'Distraction-free 8x8 block puzzle with daily global seeds.',
		taglineId: 'Puzzle balok 8x8 tanpa distraksi dengan tantangan harian global.',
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
		bundleId: 'com.rizzdev.mergedrop',
		tagline: 'Tactile cosmic physics orb dropper and merge puzzle.',
		taglineId: 'Game fisika jatuhkan bola kosmik dan gabungkan jadi Supernova.',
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
		bundleId: 'com.rizzdev.prismsort',
		tagline: 'Serene ASMR crystalline liquid and prism color sorter.',
		taglineId: 'Game sorting warna prisma yang tenang dengan suara ASMR jernih.',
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
		bundleId: 'com.rizzdev.reflexlab',
		tagline: 'Millisecond reflex, timing accuracy & circle challenges.',
		taglineId: 'Uji refleks milidetik, ketepatan waktu, dan gambar lingkaran sempurna.',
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
		bundleId: 'com.rizzdev.spywave',
		tagline: 'Pass-and-play party impostor and undercover word game.',
		taglineId: 'Game pesta susup-kata & cari impostor dengan satu HP ramean.',
		webUrl: 'https://spywave-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848013364',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=com.rizzdev.spywave',
		playListingLive: true,
	},
	{
		slug: 'tekatekin',
		name: 'Tekatekin',
		bundleId: 'id.rizzapps.tekatekin',
		tagline: 'Offline crossword letter-wheel puzzle with 360 bundled levels.',
		taglineId: 'Teka-teki silang roda huruf offline berisi 360 level siap main.',
		webUrl: 'https://tekatekin.vercel.app/',
		appStoreUrl: 'https://apps.apple.com/app/id6848243078',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=id.rizzapps.tekatekin',
		playListingLive: true,
	},
];

const RAW_UTILITY_APPS: Omit<MobileAppItem, 'featureImage' | 'iconImage' | 'pillar' | 'kind'>[] = [
	{
		slug: 'formready',
		name: 'FormReady',
		bundleId: 'id.rizzapps.formready',
		tagline: 'Offline PDF merge, compress & exact-KB photo toolkit in 3 taps.',
		taglineId: 'Gabung PDF, kompres ukuran, dan atur foto pas KB offline dalam 3 tap.',
		webUrl: 'https://formready-bice.vercel.app/',
		appStoreUrl: 'https://apps.apple.com/app/id6848243225',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=id.rizzapps.formready',
		playListingLive: true,
	},
	{
		slug: 'patungin',
		name: 'Patungin',
		bundleId: 'id.rizzapps.patungin',
		tagline: 'Offline split-bill & group trip settlement with tax, promo & ongkir.',
		taglineId: 'Hitung patungan makan & trip bareng offline lengkap pajak, promo, ongkir.',
		webUrl: 'https://patungin-rust.vercel.app/',
		appStoreUrl: 'https://apps.apple.com/pl/developer/rizky-faturriza/id1783565763',
		appStoreListingLive: false,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=id.rizzapps.patungin',
		playListingLive: true,
	},
	{
		slug: 'garasin',
		name: 'Garasin',
		bundleId: 'id.rizzapps.garasin',
		tagline: 'Offline vehicle service log, fuel km/L tracker & STNK/SIM reminders.',
		taglineId: 'Catat servis motor/mobil, hitung km/L BBM & pengingat STNK/SIM offline.',
		webUrl: 'https://garasin-ten.vercel.app/',
		appStoreUrl: 'https://apps.apple.com/pl/developer/rizky-faturriza/id1783565763',
		appStoreListingLive: false,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=id.rizzapps.garasin',
		playListingLive: true,
	},
	{
		slug: 'kedaluin',
		name: 'Kedaluin',
		bundleId: 'id.rizzapps.kedaluin',
		tagline: 'Offline household expiry tracker for pantry, skincare & documents.',
		taglineId: 'Pantau tanggal kedaluwarsa makanan, skincare, obat, dan dokumen offline.',
		webUrl: 'https://kedaluin.vercel.app/',
		appStoreUrl: 'https://apps.apple.com/pl/developer/rizky-faturriza/id1783565763',
		appStoreListingLive: false,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=id.rizzapps.kedaluin',
		playListingLive: true,
	},
	{
		slug: 'kwitansin',
		name: 'Kwitansin',
		bundleId: 'id.rizzapps.kwitansin',
		tagline: 'Offline receipt, nota & faktur maker with stamp, logo & PDF export.',
		taglineId: 'Buat kwitansi, nota, dan faktur UMKM offline dengan stempel & ekspor PDF.',
		webUrl: 'https://kwitansin.vercel.app/',
		appStoreUrl: 'https://apps.apple.com/pl/developer/rizky-faturriza/id1783565763',
		appStoreListingLive: false,
		playStoreUrl:
			'https://play.google.com/store/apps/details?id=id.rizzapps.kwitansin',
		playListingLive: true,
	},
	{
		slug: 'focusbloom',
		name: 'FocusBloom',
		bundleId: 'com.rizzdev.focusbloom',
		tagline: 'Aesthetic Pomodoro focus timer with rain audio and terrarium.',
		taglineId: 'Timer fokus Pomodoro dengan suara hujan dan terarium yang tumbuh.',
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
		bundleId: 'com.rizzdev.gridstreak',
		tagline: 'Minimalist heatmap habit tracker and yearly poster maker.',
		taglineId: 'Pelacak kebiasaan bergaya heatmap rapi dengan ekspor poster tahunan.',
		webUrl: 'https://gridstreak-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848014654',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/dev?id=5974850686775504930&hl=en',
		playListingLive: false,
	},
	{
		slug: 'auradeck',
		name: 'AuraDeck',
		bundleId: 'com.rizzdev.auradeck',
		tagline: 'Procedural mesh wallpaper, quote card & countdown studio.',
		taglineId: 'Buat wallpaper mesh 4K, kartu kutipan, dan countdown minimalis.',
		webUrl: 'https://auradeck-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/app/id6848015693',
		appStoreListingLive: true,
		playStoreUrl:
			'https://play.google.com/store/apps/dev?id=5974850686775504930&hl=en',
		playListingLive: false,
	},
	{
		slug: 'fingerspin',
		name: 'FingerSpin',
		bundleId: 'com.rizzdev.fingerspin',
		tagline: 'Multi-touch finger chooser and shareable custom spin wheel.',
		taglineId: 'Pilih pemenang dengan sentuhan jari atau roda putar kustom.',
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
		bundleId: 'com.rizzdev.driftsleep',
		tagline: 'Offline multi-layer sleep noise mixer and smart fade timer.',
		taglineId: 'Mixer suara tidur & brown noise offline dengan timer mati lembut.',
		webUrl: 'https://driftsleep-rizzdev.vercel.app',
		appStoreUrl: 'https://apps.apple.com/pl/developer/rizky-faturriza/id1783565763',
		appStoreListingLive: false,
		playStoreUrl:
			'https://play.google.com/store/apps/dev?id=5974850686775504930&hl=en',
		playListingLive: false,
	},
];

export const GAME_APPS: MobileAppItem[] = RAW_GAME_APPS.map((item) => ({
	...item,
	pillar: 'games',
	kind: 'Game',
	featureImage: `/images/apps/${item.slug}-feature.webp`,
	iconImage: `/images/apps/${item.slug}-icon.webp`,
}));

export const UTILITY_APPS: MobileAppItem[] = RAW_UTILITY_APPS.map((item) => ({
	...item,
	pillar: 'apps',
	kind: 'App',
	featureImage: `/images/apps/${item.slug}-feature.webp`,
	iconImage: `/images/apps/${item.slug}-icon.webp`,
}));

export const MOBILE_APPS: MobileAppItem[] = [...GAME_APPS, ...UTILITY_APPS];

export const LEARNIN_APP = {
	name: 'Learnin',
	subtitle: 'Code, SQL, Python AI',
	bundleId: 'id.rizzapps.learn',
	iconImage: '/images/apps/learnin-icon.webp',
	playStoreUrl: 'https://play.google.com/store/apps/details?id=id.rizzapps.learn',
	appStoreUrl: 'https://apps.apple.com/app/id6847431991',
	taglineEn:
		'Bite-sized interactive lessons for Code, SQL, and Python AI — finish a quick module anywhere without clutter.',
	taglineId:
		'Latihan interaktif singkat untuk belajar Code, SQL, dan Python AI — langsung praktik tanpa distraksi.',
	tracks: ['Code Fundamentals', 'SQL Queries', 'Python & AI'],
};
