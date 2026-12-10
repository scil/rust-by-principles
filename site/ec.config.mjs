// @ts-check
import { defineEcConfig } from '@astrojs/starlight/expressive-code';
import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';

export default defineEcConfig({
	themes: ['vitesse-dark', 'vitesse-light'],
	plugins: [pluginCollapsibleSections()],
	styleOverrides: {
		borderRadius: '0.875rem',
		codeFontFamily: "'JetBrains Mono Variable', ui-monospace, Consolas, monospace",
		codeFontSize: '0.84rem',
		codeLineHeight: '1.65',
		uiFontFamily: "'Inter Variable', system-ui, sans-serif",
		frames: {
			shadowColor: 'transparent',
			editorActiveTabIndicatorTopColor: 'var(--sl-color-accent)',
		},
	},
	defaultProps: {
		wrap: false,
	},
});
