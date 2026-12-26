export interface Experience {
	company: string;
	href?: string;
	/** 在籍期間の表示。確かな年だけを書く */
	period: string;
	role?: string;
	description: string;
}

export interface Profile {
	name: string;
	handle: string;
	title: string;
	location: string;
	experiences: Experience[];
	interests: string[];
}

export const profile: Profile = {
	name: 'Yuichiro Yamashita',
	handle: 'baseballyama',
	title: 'Software Engineer',
	location: 'Tokyo, Japan',
	experiences: [
		{
			company: 'Flyle',
			href: 'https://flyle.io',
			period: 'Since 2020',
			role: 'VP of Technology & Executive Officer',
			description:
				'I joined when the company was founded. I lead the architecture and development of multi-tenant SaaS products, AI agents and real-time voice infrastructure, from the first design to running them in production.',
		},
		{
			company: 'Fujitsu',
			period: 'Joined in 2015',
			description: 'I joined after studying economics at Keio University.',
		},
	],
	interests: [
		'Compilers, parsers and static analysis',
		'Architecture of multi-tenant SaaS as data and workloads grow',
		'How AI agents change the way we build and verify software',
	],
};
