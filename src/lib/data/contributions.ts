export interface Contribution {
	name: string;
	/** 変更の一次資料 (PR または PR 一覧) */
	href: string;
	description: string;
}

/** 自分が主導していないプロジェクトへの変更 */
export const contributions: Contribution[] = [
	{
		name: 'svelte',
		href: 'https://github.com/sveltejs/svelte/pulls?q=is%3Apr+is%3Amerged+author%3Abaseballyama',
		description:
			'Added <svelte:element>, building on an earlier community pull request, and fixed bugs in the compiler and runtime.',
	},
	{
		name: 'acorn',
		href: 'https://github.com/acornjs/acorn/pull/1369',
		description:
			'Implemented the using and await using syntax (Explicit Resource Management), released in acorn 8.15.0.',
	},
	{
		name: 'oxc',
		href: 'https://github.com/oxc-project/oxc/pulls?q=is%3Apr+is%3Amerged+author%3Abaseballyama',
		description: 'Added and fixed lint rules in oxlint.',
	},
];
