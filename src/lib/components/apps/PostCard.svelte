<script lang="ts">
	import type { AppPost } from '$lib/data/app-posts';
	import { readingMinutes } from '$lib/data/app-posts';
	import DeviceShots from '$lib/components/ui/DeviceShots.svelte';

	let { post, level = 2 }: { post: AppPost; level?: 2 | 3 } = $props();
</script>

<article
	class="surface border-border/60 bg-card/50 hover:border-cyan-400/40 relative flex h-full flex-col overflow-hidden rounded-2xl border transition-colors"
>
	<DeviceShots name={post.app} scene={post.scene} accent={post.accent} class="border-border/60 border-b" />
	<div class="flex flex-1 flex-col p-6">
		<p class="font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
			{post.app} · {readingMinutes(post)} min read
		</p>
		<svelte:element this={`h${level}`} class="font-display mt-3 text-lg leading-snug font-bold text-balance">
			<a
				href={post.path}
				class="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-cyan-400 focus-visible:after:ring-inset"
			>
				{post.heading}
			</a>
		</svelte:element>
		<p class="text-muted-foreground mt-3 text-sm leading-relaxed text-pretty">{post.seoDescription}</p>
	</div>
</article>
