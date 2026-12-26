import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	/** URL の言語プレフィックス。既定言語 (en) はプレフィックス無しなので ja のみ受ける */
	lang: (param) => (param === 'ja' ? param : undefined),
});
