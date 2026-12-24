<script lang="ts">
	import Menu from '@lucide/svelte/icons/menu';
	import X from '@lucide/svelte/icons/x';
	import IconSwap from '$lib/components/ui/IconSwap.svelte';

	/** '/' on pages other than the homepage, so the links lead back to its sections */
	let { base = '' }: { base?: string } = $props();

	const links = [
		{ label: 'About', href: '#about' },
		{ label: 'Experience', href: '#experience' },
		{ label: 'Projects', href: '#projects' },
		{ label: 'Skills', href: '#skills' },
		{ label: 'Certifications', href: '#certifications' },
		{ label: 'Contact', href: '#contact' }
	];

	let open = $state(false);

	// The menu grows out of the button that opened it
	function morph(_node: Element, { duration = 200 } = {}) {
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		return {
			duration: reduced ? 0 : duration,
			easing: (t: number) => 1 - Math.pow(1 - t, 3),
			css: (t: number, u: number) =>
				`opacity:${t};transform:scale(${0.9 + 0.1 * t});filter:blur(${u * 4}px)`
		};
	}
</script>

<header class="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4">
	<nav
		class="md:border-border/60 md:bg-background/70 flex w-full max-w-3xl items-center justify-between md:justify-center md:surface md:rounded-2xl md:border md:p-2 md:shadow-lg md:shadow-black/20 md:backdrop-blur-xl"
	>
		<ul class="hidden items-center gap-1 md:flex">
			{#each links as link (link.href)}
				<li>
					<a
						href={base + link.href}
						class="text-muted-foreground hover:text-foreground hover:bg-accent/60 rounded-[calc(1rem-0.5rem)] px-3 py-1.5 text-sm transition-colors"
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>

		<div class="ml-auto flex items-center gap-2 md:hidden">
			<button
				class="border-border/60 bg-background/70 hover:bg-accent/60 flex size-10 items-center justify-center rounded-lg border shadow-lg shadow-black/20 backdrop-blur-xl transition-colors md:hidden"
				onclick={() => (open = !open)}
				aria-label={open ? 'Close menu' : 'Open menu'}
				aria-expanded={open}
			>
				<IconSwap active={open}>
					{#snippet from()}<Menu class="size-5" />{/snippet}
					{#snippet to()}<X class="size-5" />{/snippet}
				</IconSwap>
			</button>
		</div>
	</nav>
</header>

{#if open}
	<div class="fixed inset-x-0 top-20 z-40 px-4 md:hidden">
		<div
			transition:morph
			class="surface border-border/60 bg-popover/95 origin-top-right rounded-2xl border p-2 shadow-xl shadow-black/30 backdrop-blur-xl"
		>
			<ul class="flex flex-col">
				{#each links as link (link.href)}
					<li>
						<a
							href={base + link.href}
							onclick={() => (open = false)}
							class="text-muted-foreground hover:text-foreground hover:bg-accent/60 block rounded-[calc(1rem-0.5rem)] px-3 py-2.5 text-right text-sm transition-colors"
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
{/if}
