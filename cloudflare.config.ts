import { defineConfig } from 'cf/config';

export default defineConfig({
	accountId: 'b163e9282abdc8f23953f546acfe01dd',
	worker: {
		name: 'rizzdev-studio-site',
		compatibilityDate: '2026-12-19',
		assets: {
			htmlHandling: 'auto-trailing-slash',
			notFoundHandling: '404-page',
		},
		domains: ['rfaturriza.my.id', 'www.rfaturriza.my.id'],
	},
});
