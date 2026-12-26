<script lang="ts">
	import { version } from '$app/env';
	import { profile } from '#lib/data/profile.ts';
	import { contributions } from '#lib/data/contributions.ts';
	import { projectGroups } from '#lib/data/projects.ts';
	import { talkYears, primaryUrl } from '#lib/data/talks.ts';
	import { DEFAULT_LOCALE, blogPath, postPath } from '#lib/i18n.ts';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import SocialLinks from '#lib/components/SocialLinks.svelte';
	import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '#lib/config.ts';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const ogImage = `${SITE_URL}/ogp/home.png`;
</script>

<svelte:head>
	<title>{profile.name} — {SITE_NAME}</title>
	<meta name="description" content={SITE_DESCRIPTION} />
	<meta property="og:title" content="{profile.name} (@{profile.handle})" />
	<meta property="og:description" content={SITE_DESCRIPTION} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={SITE_URL} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1260" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content={ogImage} />
	<link rel="canonical" href={SITE_URL} />
</svelte:head>

<section class="hero container wide">
	<div class="hero-main">
		<!--
			scripts/build-avatar.mjs が原寸 (460px) から書き出した WebP。表示は 96px
			(640px 以下では 76px) なので、DPR に応じてブラウザに選ばせる。原寸をそのまま
			配ると 41KB だが、DPR 2 なら 9.5KB で済む。

			?v= はデプロイごとのキャッシュバスター。/generated/* は _headers で
			immutable / 1 年にしているが、この 3 枚はファイル名に内容ハッシュを持たない
			ため、これが無いとアバターを差し替えても 1 年間古いままになる。
		-->
		<img
			class="hero-avatar"
			src="/generated/avatar/avatar-192.webp?v={version}"
			srcset="/generated/avatar/avatar-96.webp?v={version} 96w, /generated/avatar/avatar-192.webp?v={version} 192w, /generated/avatar/avatar-288.webp?v={version} 288w"
			sizes="(max-width: 640px) 76px, 96px"
			alt={profile.name}
			width="96"
			height="96"
			decoding="async"
		/>
		<p class="hero-eyebrow">{profile.title} — {profile.location}</p>
		<h1 class="hero-name">{profile.name}</h1>

		<div class="hero-intro">
			<p>
				I'm VP of Technology and Executive Officer at
				<a href="https://flyle.io" target="_blank" rel="noopener noreferrer">Flyle</a>, where I lead
				the architecture and development of SaaS products, AI agents and real-time voice
				infrastructure. I still write code.
			</p>
			<p>
				I'm also a member of the
				<a href="https://svelte.dev" target="_blank" rel="noopener noreferrer">Svelte</a> core team.
				My open source work focuses on compilers, static analysis and developer tooling.
			</p>
		</div>

		<div class="hero-meta">
			<SocialLinks />
		</div>
	</div>

	<aside class="hero-side">
		<h2 class="side-label">Latest writing</h2>
		{#if data.latestPosts.length}
			<ul class="side-list">
				{#each data.latestPosts as post (post.slug)}
					<li>
						<a href={postPath(DEFAULT_LOCALE, post.slug)}>
							<span class="side-date">{post.date}</span>
							<span class="side-title">{post.title}</span>
						</a>
					</li>
				{/each}
			</ul>
			<a class="more-link" href={blogPath(DEFAULT_LOCALE)}>All posts →</a>
		{:else}
			<p class="empty">No posts yet.</p>
		{/if}
	</aside>
</section>

<section class="section container wide" id="background">
	<header class="section-head">
		<h2 class="section-label">Background</h2>
		<p class="section-note">Where I work, and what I like to think about.</p>
	</header>
	{#each profile.experiences as experience (experience.company)}
		<section class="group">
			<div class="group-head">
				<h3 class="group-title">
					{#if experience.href}
						<a href={experience.href} target="_blank" rel="noopener noreferrer">
							{experience.company}
						</a>
					{:else}
						{experience.company}
					{/if}
				</h3>
				<p class="group-count">{experience.period}</p>
			</div>
			<div class="experience">
				{#if experience.role}
					<p class="experience-role">{experience.role}</p>
				{/if}
				<p class="experience-desc">{experience.description}</p>
			</div>
		</section>
	{/each}
	<section class="group">
		<div class="group-head">
			<h3 class="group-title">Interests</h3>
		</div>
		<ul class="interest-list">
			{#each profile.interests as interest (interest)}
				<li>{interest}</li>
			{/each}
		</ul>
	</section>
</section>

<section class="section container wide" id="projects">
	<header class="section-head">
		<h2 class="section-label">Projects</h2>
		<p class="section-note">Open source I contribute to, build and maintain.</p>
	</header>
	<section class="group">
		<div class="group-head">
			<h3 class="group-title">Upstream</h3>
			<p class="group-count">{contributions.length} projects</p>
			<p class="group-note">Selected changes to projects that others lead.</p>
		</div>
		<ul class="project-list">
			{#each contributions as contribution (contribution.name)}
				<li class="project">
					<a
						class="project-name"
						href={contribution.href}
						target="_blank"
						rel="noopener noreferrer"
					>
						{contribution.name}
					</a>
					<p class="project-desc">{contribution.description}</p>
				</li>
			{/each}
		</ul>
	</section>
	{#each projectGroups as group (group.title)}
		<section class="group">
			<div class="group-head">
				<h3 class="group-title">{group.title}</h3>
				<p class="group-count">
					{group.projects.length}
					{group.projects.length === 1 ? 'project' : 'projects'}
				</p>
				<p class="group-note">{group.note}</p>
			</div>
			<ul class="project-list">
				{#each group.projects as project (project.name)}
					<ProjectCard {project} />
				{/each}
			</ul>
		</section>
	{/each}
</section>

<section class="section container wide" id="speaking">
	<header class="section-head">
		<h2 class="section-label">Speaking</h2>
		<p class="section-note">Conference and meetup talks, newest first.</p>
	</header>
	{#each talkYears as year (year.year)}
		<section class="group">
			<div class="group-head">
				<h3 class="group-title">{year.year}</h3>
				<p class="group-count">
					{year.talks.length}
					{year.talks.length === 1 ? 'talk' : 'talks'}
				</p>
			</div>
			<ul class="talk-list">
				{#each year.talks as talk (talk.title)}
					{const primary = $derived(primaryUrl(talk))}
					<li class="talk">
						<p class="talk-meta">
							<time datetime={talk.date}>{talk.date}</time>
							{#if talk.eventUrl}
								<a
									class="talk-event"
									href={talk.eventUrl}
									target="_blank"
									rel="noopener noreferrer"
								>
									{talk.event}
								</a>
							{:else}
								<span class="talk-event">{talk.event}</span>
							{/if}
							{#if talk.slidesUrl && talk.videoUrl}
								<a class="talk-link" href={talk.videoUrl} target="_blank" rel="noopener noreferrer">
									Video
								</a>
							{/if}
							{#if talk.repoUrl}
								<a class="talk-link" href={talk.repoUrl} target="_blank" rel="noopener noreferrer">
									Source
								</a>
							{/if}
						</p>
						{#if primary}
							<a class="talk-title" href={primary} target="_blank" rel="noopener noreferrer">
								{talk.title}
							</a>
						{:else}
							<span class="talk-title">{talk.title}</span>
						{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</section>
