// The Rust runner. Code goes to the official Playground API, which allows
// calls from any site. The comparison languages are only read, never run.

export interface RunResult {
	ok: boolean;
	stdout: string;
	stderr: string;
}

const PLAYGROUND = 'https://play.rust-lang.org/execute';

export async function runRust(code: string, tests: boolean): Promise<RunResult> {
	const res = await fetch(PLAYGROUND, {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify({
			channel: 'stable',
			mode: 'debug',
			edition: '2024',
			crateType: tests ? 'lib' : 'bin',
			tests,
			backtrace: false,
			code,
		}),
	});
	if (!res.ok) {
		return { ok: false, stdout: '', stderr: `Playground error: HTTP ${res.status}` };
	}
	const body = (await res.json()) as { success: boolean; stdout: string; stderr: string };
	return { ok: body.success, stdout: body.stdout, stderr: cleanCargo(body.stderr) };
}

/** Drops Cargo's progress lines, keeps the compiler's messages. */
function cleanCargo(stderr: string): string {
	return stderr
		.split('\n')
		.filter((l) => !/^\s*(Compiling|Finished|Running|Downloaded|Blocking)\b/.test(l))
		.join('\n')
		.trim();
}

export interface TestLine {
	name: string;
	ok: boolean;
}

/** Reads `test tests::name ... ok` lines from libtest output. */
export function parseTests(stdout: string): TestLine[] {
	const out: TestLine[] = [];
	for (const line of stdout.split('\n')) {
		const m = /^test (\S+) \.\.\. (ok|FAILED)/.exec(line);
		if (m) out.push({ name: m[1].replace(/^tests::/, '').replaceAll('_', ' '), ok: m[2] === 'ok' });
	}
	return out;
}
