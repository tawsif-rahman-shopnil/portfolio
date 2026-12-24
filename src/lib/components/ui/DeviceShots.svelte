<script lang="ts">
	import { cn } from '$lib/utils';

	interface Props {
		name: string;
		screens: string[];
		accent?: string;
		wide?: boolean;
		class?: string;
	}

	let { name, screens, accent = '#0ea5e9', wide = false, class: className }: Props = $props();

	const front = $derived(screens[screens.length - 1]);
	const back = $derived(screens.slice(0, -1));
	const src = (id: string) => `/images/screens/${id}.webp`;
</script>

<!-- Real app screens. The front phone carries the alt text; the ones behind are decorative. -->
<div
	class={cn('group/shots relative isolate overflow-hidden', className)}
	style="background: radial-gradient(90% 90% at 50% 100%, color-mix(in oklab, {accent} 42%, transparent), transparent 72%), linear-gradient(180deg, #0b1424, #0a0f1a);"
>
	<div
		class="absolute inset-0 -z-10 [background-image:radial-gradient(#7dd3fc_1px,transparent_1px)] [background-size:18px_18px] opacity-15"
	></div>
	{#each back as id, i (id)}
		<img
			src={src(id)}
			alt=""
			loading="lazy"
			decoding="async"
			class={cn(
				'absolute top-[24%] w-[36%] opacity-90 transition-transform duration-500 ease-out motion-reduce:transition-none',
				back.length === 1
					? 'left-[15%] -rotate-6 group-hover/shots:-translate-x-1.5'
					: i === 0
						? 'left-[6%] -rotate-8 group-hover/shots:-translate-x-1.5'
						: 'right-[6%] rotate-8 group-hover/shots:translate-x-1.5'
			)}
		/>
	{/each}
	<img
		src={src(front)}
		alt={wide ? `${name} running in a browser` : `${name} app running on a phone`}
		loading="lazy"
		decoding="async"
		class={cn(
			'absolute drop-shadow-2xl transition-transform duration-500 ease-out group-hover/shots:-translate-y-2 motion-reduce:transition-none',
			wide
				? 'top-[14%] left-[8%] w-[84%]'
				: cn('top-[12%] w-[42%]', back.length === 1 ? 'left-[43%] rotate-2' : 'left-[29%]')
		)}
	/>
</div>
