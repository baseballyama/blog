// See https://svelte.dev/docs/kit/types#app.d.ts

// import / export を持たないので、このファイル全体がグローバル宣言として扱われる
// （SvelteKit の雛形にある `declare global { ... } export {}` と同じ意味）。
declare namespace App {
	interface Locals {
		/** 英語ページで「日本語でも読めます」の案内を出すか (hooks.server.ts が決める) */
		suggestJa: boolean;
	}
}

// 使うものだけを宣言する。バインディングを足したら `wrangler types` の出力に置き換える。
declare module 'cloudflare:workers' {
	export function waitUntil(promise: Promise<unknown>): void;
}
