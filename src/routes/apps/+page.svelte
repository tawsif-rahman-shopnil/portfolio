<script lang="ts">
	import { profile } from '$lib/data/resume';
	import { mainPosts } from '$lib/data/app-posts';
	import Navbar from '$lib/components/sections/Navbar.svelte';
	import Footer from '$lib/components/sections/Footer.svelte';
	import Seo from '$lib/components/apps/Seo.svelte';
	import PostCard from '$lib/components/apps/PostCard.svelte';

	const description =
		'Guides to the three apps I built and maintain: an expense tracker in taka, a habit tracker with a focus timer, and an offline AI text message analyzer.';
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'CollectionPage',
		name: 'Apps by Tawsif Rahman Shopnil',
		description,
		url: `${profile.website}/apps/`,
		mainEntity: {
			'@type': 'ItemList',
			itemListElement: mainPosts.map((p, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: p.app,
				url: profile.website + p.path
			}))
		}
	};
</script>

<Seo
	title="Apps by {profile.name}"
	{description}
	path="/apps/"
	image="/images/projects/pocket-hishab.jpg"
	imageAlt="Pocket Hishab app screens"
	{jsonLd}
/>

<Navbar base="/" />

<main class="mx-auto max-w-6xl px-6 pt-28 pb-24 md:pt-36">
	<header class="max-w-2xl">
		<p class="font-mono text-xs tracking-wider text-cyan-300 uppercase">Independent apps</p>
		<h1 class="font-display mt-4 text-3xl leading-tight font-bold sm:text-4xl md:text-5xl">
			Apps I built, and how to use them well
		</h1>
		<p class="text-muted-foreground mt-5 text-lg leading-relaxed">
			Practical guides to money, habits and messages, with the free apps I designed, built and published.
		</p>
	</header>
	<div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each mainPosts as post (post.path)}
			<PostCard {post} />
		{/each}
	</div>
</main>

<Footer />
