// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://scil.github.io',
	base: '/rust-by-principles',
	vite: {
		// Lesson code lives in ../lessons and is imported as text.
		server: { fs: { allow: ['..'] } },
	},
	integrations: [
		starlight({
			title: { en: 'Rust by Principles', 'zh-CN': '原则学 Rust' },
			description:
				'Learn Rust through the principles of clean code, compared with Java, JavaScript, TypeScript and PHP.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				'zh-cn': { label: '简体中文', lang: 'zh-CN' },
			},
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/scil/rust-by-principles' }],
			customCss: ['./src/styles/tokens.css', './src/styles/global.css'],
			sidebar: [
				{
					label: 'Clean Code',
					translations: { 'zh-CN': '整洁代码' },
					items: [{ autogenerate: { directory: 'lessons' } }],
				},
			],
		}),
	],
});
