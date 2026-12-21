import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://rfaturriza.my.id',
	output: 'static',
	integrations: [
		sitemap({
			filter: (page) => {
				const pathname = new URL(page).pathname.replace(/\/+$/, '') || '/';
				return pathname !== '/404';
			},
			serialize(item) {
				const url = new URL(item.url);
				if (url.pathname !== '/' && url.pathname.endsWith('/')) {
					url.pathname = url.pathname.replace(/\/+$/, '');
				}
				return { ...item, url: url.href };
			},
		}),
	],
});
