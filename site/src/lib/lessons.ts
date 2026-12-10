// Reads lesson source files from `../lessons` at build time.
// The pages never hold a second copy of the code.

const files = import.meta.glob('../../../lessons/*/**/*.{rs,java,js,ts,php}', {
	query: '?raw',
	import: 'default',
	eager: true,
}) as Record<string, string>;

export type Lang = 'rust' | 'java' | 'js' | 'ts' | 'php';

export const LANGS: { id: Lang; label: string; ext: string; shiki: string; color: string }[] = [
	{ id: 'rust', label: 'Rust', ext: 'rs', shiki: 'rust', color: 'var(--lang-rust)' },
	{ id: 'java', label: 'Java', ext: 'java', shiki: 'java', color: 'var(--lang-java)' },
	{ id: 'js', label: 'JS', ext: 'js', shiki: 'js', color: 'var(--lang-js)' },
	{ id: 'ts', label: 'TS', ext: 'ts', shiki: 'ts', color: 'var(--lang-ts)' },
	{ id: 'php', label: 'PHP', ext: 'php', shiki: 'php', color: 'var(--lang-php)' },
];

export interface SourceFile {
	lang: Lang;
	/** Path inside the repository, for example `lessons/01-x/rust/examples/a.rs`. */
	path: string;
	code: string;
}

function rel(key: string): string {
	return key.replace(/^(\.\.\/)+/, '');
}

/**
 * Finds the file of one example in one language. The convention: the file
 * name without extension equals `name`, ignoring case. Rust looks in
 * `examples/` first, then `src/`.
 */
export function source(lesson: string, lang: Lang, name: string): SourceFile | undefined {
	const ext = LANGS.find((l) => l.id === lang)!.ext;
	const prefix = `lessons/${lesson}/${lang}/`;
	const candidates = Object.keys(files)
		.map((k) => [k, rel(k)] as const)
		.filter(([, p]) => p.startsWith(prefix) && p.endsWith(`.${ext}`))
		.filter(([, p]) => {
			const base = p.slice(p.lastIndexOf('/') + 1, -(ext.length + 1));
			return base.toLowerCase() === name.toLowerCase();
		})
		.sort(([, a], [, b]) => rank(a) - rank(b));
	const hit = candidates[0];
	if (!hit) return undefined;
	return { lang, path: hit[1], code: files[hit[0]] };
}

function rank(path: string): number {
	if (path.includes('/examples/')) return 0;
	if (path.includes('/src/')) return 1;
	return 2;
}

export function sourceAt(path: string): string {
	const key = Object.keys(files).find((k) => rel(k) === path);
	if (!key) throw new Error(`lesson file not found: ${path}`);
	return files[key];
}
