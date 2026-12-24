<script lang="ts">
	import { profile } from '$lib/data/resume';

	interface Props {
		title: string;
		description: string;
		path: string;
		image: string;
		imageAlt: string;
		type?: 'website' | 'article';
		published?: string;
		appStoreId?: string;
		jsonLd: object;
	}

	let {
		title,
		description,
		path,
		image,
		imageAlt,
		type = 'website',
		published,
		appStoreId,
		jsonLd
	}: Props = $props();

	const url = $derived(profile.website + path);
	const img = $derived(profile.website + image);
	const ld = $derived(JSON.stringify(jsonLd).replace(/</g, '\\u003c'));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="robots" content="index, follow, max-image-preview:large" />
	<meta name="author" content={profile.name} />
	<link rel="canonical" href={url} />
	<meta property="og:site_name" content={profile.name} />
	<meta property="og:type" content={type} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={img} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="675" />
	<meta property="og:image:alt" content={imageAlt} />
	{#if published}
		<meta property="article:published_time" content={published} />
		<meta property="article:author" content={profile.name} />
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={img} />
	{#if appStoreId}
		<meta name="apple-itunes-app" content="app-id={appStoreId}" />
	{/if}
	{@html `<script type="application/ld+json">${ld}</` + `script>`}
</svelte:head>
