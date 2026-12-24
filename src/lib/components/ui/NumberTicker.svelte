<script lang="ts">
	import { useInView } from 'motion-sv';
	import { cn } from '$lib/utils';

	interface NumberTickerProps {
		value: number;
		class?: string;
		prefix?: string;
		suffix?: string;
	}

	let { value, class: className, prefix = '', suffix = '' }: NumberTickerProps = $props();

	let spanRef: HTMLSpanElement | null = $state(null);

	const text = $derived(`${prefix}${value.toLocaleString('en-US')}${suffix}`);
	const view = useInView(
		() => spanRef!,
		() => ({ once: true }) as any
	);
</script>

<!-- Digits pop in one after another -->
<span bind:this={spanRef} class={cn('inline-block tracking-wider tabular-nums', className)}>
	<span class="sr-only">{text}</span>
	{#each text.split('') as char, i (i)}
		<span
			aria-hidden="true"
			class="digit"
			class:digit-in={view.current}
			style="animation-delay: {250 + i * 90}ms">{char}</span
		>
	{/each}
</span>
