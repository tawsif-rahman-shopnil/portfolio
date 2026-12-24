<script lang="ts">
	import Copy from '@lucide/svelte/icons/copy';
	import IconSwap from './IconSwap.svelte';

	let { text, label }: { text: string; label: string } = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout>;

	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			return;
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 1800);
	}
</script>

<button
	type="button"
	onclick={copy}
	aria-label={label}
	title={label}
	class="border-border bg-secondary/30 hover:bg-secondary/70 flex size-11.5 cursor-pointer items-center justify-center rounded-full border transition-colors"
>
	<IconSwap active={copied}>
		{#snippet from()}<Copy class="size-4" />{/snippet}
		{#snippet to()}
			<svg viewBox="0 0 24 24" class="size-4 text-emerald-400" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
				<path d="M5 13l4 4L19 7" pathLength="1" class="check-draw" class:drawn={copied} />
			</svg>
		{/snippet}
	</IconSwap>
</button>
<span class="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
