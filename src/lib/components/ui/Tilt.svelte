<script lang="ts">
	import { cn } from '$lib/utils';
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		class?: string;
		max?: number;
	}

	let { children, class: className, max = 4 }: Props = $props();

	let el: HTMLDivElement;

	function move(e: PointerEvent) {
		if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const r = el.getBoundingClientRect();
		const x = (e.clientX - r.left) / r.width - 0.5;
		const y = (e.clientY - r.top) / r.height - 0.5;
		el.style.transform = `perspective(900px) rotateX(${-y * max * 2}deg) rotateY(${x * max * 2}deg)`;
	}

	function reset() {
		el.style.transform = '';
	}
</script>

<div
	bind:this={el}
	onpointermove={move}
	onpointerleave={reset}
	role="presentation"
	class={cn('transition-transform duration-200 ease-out', className)}
>
	{@render children()}
</div>
