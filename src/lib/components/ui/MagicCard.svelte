<script lang="ts">
	import { motion, useMotionTemplate, useMotionValue } from 'motion-sv';
	import { cn } from '$lib/utils';
	import type { Snippet } from 'svelte';

	interface MagicCardProps {
		children?: Snippet;
		class?: string;
		gradientSize?: number;
		gradientColor?: string;
		gradientOpacity?: number;
		gradientFrom?: string;
		gradientTo?: string;
	}

	let {
		children,
		class: className,
		gradientSize = 200,
		gradientColor = '#262626',
		gradientOpacity = 0.8,
		gradientFrom = '#0ea5e9',
		gradientTo = '#22d3ee'
	}: MagicCardProps = $props();

	let mouseX = $derived(useMotionValue(-gradientSize));
	let mouseY = $derived(useMotionValue(-gradientSize));

	let borderGradient = $derived(
		useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px in oklch, ${gradientFrom}, ${gradientTo}, var(--border) 100%)`
	);
	let overlayGradient = $derived(
		useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px in oklch, ${gradientColor}, transparent 100%)`
	);

	const reset = () => {
		mouseX.set(-gradientSize);
		mouseY.set(-gradientSize);
	};

	const handlePointerMove = (e: PointerEvent) => {
		const target = e.currentTarget as HTMLElement;
		const rect = target.getBoundingClientRect();
		mouseX.set(e.clientX - rect.left);
		mouseY.set(e.clientY - rect.top);
	};

	$effect(() => {
		reset();
	});

	$effect(() => {
		const handleGlobalPointerOut = (e: PointerEvent) => {
			if (!e.relatedTarget) {
				reset();
			}
		};

		const handleVisibility = () => {
			if (document.visibilityState !== 'visible') {
				reset();
			}
		};

		window.addEventListener('pointerout', handleGlobalPointerOut);
		window.addEventListener('blur', reset);
		document.addEventListener('visibilitychange', handleVisibility);

		return () => {
			window.removeEventListener('pointerout', handleGlobalPointerOut);
			window.removeEventListener('blur', reset);
			document.removeEventListener('visibilitychange', handleVisibility);
		};
	});
</script>

<div
	class={cn('group relative rounded-[inherit]', className)}
	onpointermove={handlePointerMove}
	onpointerleave={reset}
	onpointerenter={reset}
	role="region"
>
	<motion.div
		class="bg-border pointer-events-none absolute inset-0 rounded-[inherit] duration-300 group-hover:opacity-100"
		style={{ background: borderGradient }}
	/>
	<div class="bg-card surface absolute inset-px rounded-[calc(1rem-1px)]"></div>
	<motion.div
		class="pointer-events-none absolute inset-px rounded-[calc(1rem-1px)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
		style={{ background: overlayGradient, opacity: gradientOpacity }}
	/>
	<div class="relative h-full">
		{#if children}
			{@render children()}
		{/if}
	</div>
</div>
