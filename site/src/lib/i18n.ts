// UI strings of the course components, in both site languages.

const strings = {
	en: {
		compareWith: 'Compare with',
		run: 'Run',
		test: 'Test',
		running: 'Running',
		ok: 'Finished',
		failed: 'Failed',
		playgroundNote: 'Compiled by the official Rust Playground',
		runTests: 'Run tests',
		reset: 'Reset',
		solution: 'Show one solution',
		allPassed: 'All tests pass. Nice work!',
		compileError: 'Does not compile yet. In TDD, that counts as a failing test.',
		saved: 'Your code is saved in this browser.',
		addFunction: 'Add a function',
		addType: 'Add a type',
		changes: 'must change',
		untouched: 'untouched',
		newCode: 'new code',
	},
	'zh-cn': {
		compareWith: '对照语言',
		run: '运行',
		test: '测试',
		running: '运行中',
		ok: '完成',
		failed: '失败',
		playgroundNote: '由官方 Rust Playground 编译',
		runTests: '运行测试',
		reset: '重置',
		solution: '查看一种解法',
		allPassed: '测试全部通过，干得漂亮！',
		compileError: '还不能编译。在 TDD 里，这也算一次失败的测试。',
		saved: '你的代码保存在这个浏览器里。',
		addFunction: '新增一个函数',
		addType: '新增一个类型',
		changes: '必须修改',
		untouched: '不用动',
		newCode: '新代码',
	},
} as const;

export type Locale = keyof typeof strings;
export type Strings = (typeof strings)[Locale];

export function localeOf(url: URL, base: string): Locale {
	const path = url.pathname.slice(base.replace(/\/$/, '').length);
	return path.startsWith('/zh-cn') ? 'zh-cn' : 'en';
}

export function t(locale: Locale): Strings {
	return strings[locale];
}
