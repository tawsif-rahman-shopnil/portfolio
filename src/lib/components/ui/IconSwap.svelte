<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		active: boolean;
		from: Snippet;
		to: Snippet;
	}

	// Cross-fades two icons, blurring the outgoing one
	let { active, from, to }: Props = $props();

	const base = 'col-start-1 row-start-1 transition-[opacity,filter,scale] duration-200 ease-out';
	const hidden = 'scale-75 opacity-0 blur-[4px]';
</script>

<span class="inline-grid place-items-center" aria-hidden="true">
	<span class="{base} {active ? hidden : ''}">{@render from()}</span>
	<span class="{base} {active ? '' : hidden}">{@render to()}</span>
</span>
