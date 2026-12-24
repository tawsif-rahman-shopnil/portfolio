<script lang="ts">
	import { cn } from '$lib/utils';

	// Raise this when an image changes, so browsers fetch the new one instead of a saved copy
	const VERSION = 3;

	interface Props {
		name: string;
		/** File name in static/images/scenes: every device for the project, already composed */
		scene: string;
		accent?: string;
		/** Load right away, for an image at the top of a page */
		eager?: boolean;
		class?: string;
	}

	let { name, scene, accent = '#0ea5e9', eager = false, class: className }: Props = $props();
</script>

<div
	class={cn('group/shots relative isolate aspect-[16/11] overflow-hidden', className)}
	style="background: radial-gradient(90% 90% at 50% 100%, color-mix(in oklab, {accent} 42%, transparent), transparent 72%), linear-gradient(180deg, #0b1424, #0a0f1a);"
>
	<div
		class="absolute inset-0 -z-10 [background-image:radial-gradient(#7dd3fc_1px,transparent_1px)] [background-size:18px_18px] opacity-15"
	></div>
	<img
		src="/images/scenes/{scene}.webp?v={VERSION}"
		alt="{name} screens on real devices"
		width="1200"
		height="825"
		loading={eager ? 'eager' : 'lazy'}
		fetchpriority={eager ? 'high' : undefined}
		decoding="async"
		class="h-full w-full object-contain transition-transform duration-500 ease-out group-hover/shots:-translate-y-1.5 motion-reduce:transition-none"
	/>
</div>
