<script lang="ts">
	import { cn } from '$lib/utils';

	interface Props {
		name: string;
		website?: string;
		appStore?: string;
		playStore?: string;
		class?: string;
	}

	let { name, website, appStore, playStore, class: className }: Props = $props();

	const links = $derived(
		[
			{ href: playStore, img: 'google-play', label: `Get ${name} on Google Play` },
			{ href: appStore, img: 'app-store', label: `Download ${name} on the App Store` },
			{ href: website, img: 'website', label: `Visit the ${name} website` }
		].filter((l) => l.href)
	);
</script>

<!-- Three equal columns, so a badge is the same size on every card. -->
<div class={cn('grid grid-cols-3 gap-2.5', className)}>
	{#each links as link (link.img)}
		{@const external = !link.href?.startsWith('/')}
		<a
			href={link.href}
			target={external ? '_blank' : undefined}
			rel={external ? 'noopener noreferrer' : 'external'}
			aria-label={link.label}
			class="relative z-20 rounded-md transition-all hover:-translate-y-0.5 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
		>
			<img src="/images/{link.img}.svg" alt="" width="218" height="64" class="h-auto w-full" />
		</a>
	{/each}
</div>
