<script lang="ts">
	import { profile } from '$lib/data/resume';
	import { mainPosts, POST_DATE, postJsonLd, readingMinutes, type AppPost } from '$lib/data/app-posts';
	import Navbar from '$lib/components/sections/Navbar.svelte';
	import Footer from '$lib/components/sections/Footer.svelte';
	import ScrollProgress from '$lib/components/ui/ScrollProgress.svelte';
	import DeviceShots from '$lib/components/ui/DeviceShots.svelte';
	import StoreButtons from '$lib/components/ui/StoreButtons.svelte';
	import Seo from './Seo.svelte';
	import PostCard from './PostCard.svelte';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import Info from '@lucide/svelte/icons/info';

	let { post }: { post: AppPost } = $props();

	const day = $derived(post.updated ?? POST_DATE);
	const date = $derived(
		new Date(day + 'T00:00:00Z').toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC'
		})
	);
	/** One chapter per group. Posts without groups get a single unnamed one. */
	const chapters = $derived.by(() => {
		const list: { name?: string; items: { id: string; title: string }[] }[] = [];
		for (const s of post.sections) {
			if (!list.length || list[list.length - 1].name !== s.group) list.push({ name: s.group, items: [] });
			list[list.length - 1].items.push({ id: s.id, title: s.title });
		}
		list[list.length - 1].items.push({ id: 'faq', title: 'Frequently asked questions' });
		return list;
	});
	const isGuide = $derived(chapters.length > 1);
	const related = $derived(mainPosts.filter((p) => p.app !== post.app));
</script>

<Seo
	title={post.seoTitle}
	description={post.seoDescription}
	path={post.path}
	image="/images/projects/{post.ogImage}.jpg"
	imageAlt="{post.app} app screens"
	type="article"
	published={POST_DATE}
	appStoreId={post.appStoreId}
	jsonLd={postJsonLd(post)}
/>

{#snippet contents()}
	{#each chapters as c (c.name ?? '')}
		<div>
			{#if c.name}
				<p class="mb-2.5 text-sm font-medium">{c.name}</p>
			{/if}
			<ul class="border-border/60 space-y-2.5 border-l text-sm">
				{#each c.items as item (item.id)}
					<li>
						<a
							href="#{item.id}"
							class="text-muted-foreground hover:text-foreground -ml-px block border-l border-transparent pl-4 leading-snug transition-colors hover:border-cyan-400"
							>{item.title}</a
						>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
{/snippet}

<ScrollProgress class="bg-linear-to-r/oklch from-cyan-400 via-sky-500 to-blue-600" />
<Navbar base="/" />

<main class="mx-auto max-w-6xl px-6 pt-28 pb-24 md:pt-36" style="--app: {post.accent}">
	<nav aria-label="Breadcrumb" class="text-muted-foreground text-sm">
		<ol class="flex flex-wrap items-center gap-1.5">
			<li><a class="hover:text-foreground" href="/">Home</a></li>
			<li class="flex items-center gap-1.5">
				<ChevronRight class="size-3.5" aria-hidden="true" />
				<a class="hover:text-foreground" href="/apps/">Apps</a>
			</li>
			<li class="flex items-center gap-1.5">
				<ChevronRight class="size-3.5" aria-hidden="true" />
				<span aria-current="page" class="text-foreground">{post.app}</span>
			</li>
		</ol>
	</nav>

	<article>
		<header class="mt-8 max-w-3xl">
			<p class="font-mono text-xs tracking-wider text-cyan-300 uppercase">{post.category}</p>
			<h1
				class="font-display mt-4 text-3xl leading-tight font-bold text-balance sm:text-4xl md:text-5xl md:leading-[1.12]"
			>
				{post.heading}
			</h1>
			<p class="text-muted-foreground mt-5 text-lg leading-relaxed text-pretty">{post.intro}</p>
			<div class="text-muted-foreground mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
				<span>
					By
					<a href="/" rel="author" class="text-foreground font-medium underline-offset-4 hover:underline"
						>{profile.name}</a
					>
				</span>
				<span aria-hidden="true">·</span>
				<span>{post.updated ? 'Updated ' : ''}<time datetime={day}>{date}</time></span>
				<span aria-hidden="true">·</span>
				<span>{readingMinutes(post)} min read</span>
			</div>
			<StoreButtons
				fixed
				name={post.app}
				playStore={post.playStore}
				appStore={post.appStore}
				class="mt-7"
			/>
		</header>

		<DeviceShots
			eager
			name={post.app}
			scene={post.scene}
			accent={post.accent}
			class="border-border/60 surface mt-10 rounded-2xl border md:aspect-[2/1]"
		/>

		<div class="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
			<div class="min-w-0 space-y-16">
				{#if isGuide}
					<details class="border-border/60 bg-card/50 group rounded-2xl border lg:hidden">
						<summary
							class="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium [&::-webkit-details-marker]:hidden"
						>
							Contents
							<ChevronRight
								class="text-muted-foreground size-4 shrink-0 transition-transform group-open:rotate-90"
								aria-hidden="true"
							/>
						</summary>
						<nav aria-label="Contents" class="space-y-5 px-5 pb-5">
							{@render contents()}
						</nav>
					</details>
				{/if}
				{#each post.sections as s, i (s.id)}
					<section id={s.id} class="scroll-mt-28">
						{#if s.group && s.group !== post.sections[i - 1]?.group}
							<p
								class="border-border/60 font-mono mb-8 border-b pb-3 text-xs tracking-wider text-[var(--app)] uppercase"
							>
								{s.group}
							</p>
						{/if}
						<div class={s.shot ? 'grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-10' : ''}>
							<div>
								<h2 class="font-display text-2xl leading-snug font-bold text-balance">{s.title}</h2>
								{#each s.paragraphs as p (p)}
									<p class="mt-4 text-[1.05rem] leading-[1.75] text-pretty text-zinc-300">{p}</p>
								{/each}
								{#if s.steps}
									<ol class="mt-5 space-y-3">
										{#each s.steps as step, i (step)}
											<li class="flex gap-3.5 text-[1.05rem] leading-relaxed text-zinc-300">
												<span
													aria-hidden="true"
													class="font-mono mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--app)_18%,transparent)] text-xs text-[var(--app)]"
													>{i + 1}</span
												>
												<span>{step}</span>
											</li>
										{/each}
									</ol>
								{/if}
								{#if s.list}
									<ul class="mt-5 space-y-3">
										{#each s.list as item (item)}
											<li class="flex gap-3.5 text-[1.05rem] leading-relaxed text-zinc-300">
												<span aria-hidden="true" class="mt-3 size-1.5 shrink-0 rounded-full bg-[var(--app)]"></span>
												<span>{item}</span>
											</li>
										{/each}
									</ul>
								{/if}
								{#if s.note}
									<p
										class="border-border/60 bg-card/50 text-muted-foreground mt-6 flex gap-3 rounded-xl border p-4 text-sm leading-relaxed"
									>
										<Info class="mt-0.5 size-4 shrink-0 text-cyan-300" aria-hidden="true" />
										<span>{s.note}</span>
									</p>
								{/if}
							</div>
							{#if s.shot}
								<figure class="mx-auto w-52 md:w-full">
									<img
										src="/images/apps/{s.shot.src}.webp"
										alt={s.shot.alt}
										width="480"
										height="1014"
										loading="lazy"
										decoding="async"
										class="h-auto w-full"
									/>
									<figcaption class="text-muted-foreground mt-3 text-center text-xs leading-relaxed">
										{s.shot.caption}
									</figcaption>
								</figure>
							{/if}
						</div>
					</section>
				{/each}

				<section id="faq" class="scroll-mt-28">
					<h2 class="font-display text-2xl font-bold">Frequently asked questions</h2>
					<div class="divide-border/60 border-border/60 mt-5 divide-y border-y">
						{#each post.faq as f, i (f.q)}
							<details class="group" open={i === 0}>
								<summary
									class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden"
								>
									<h3>{f.q}</h3>
									<ChevronRight
										class="text-muted-foreground size-4 shrink-0 transition-transform group-open:rotate-90"
										aria-hidden="true"
									/>
								</summary>
								<p class="text-muted-foreground pb-5 leading-relaxed">{f.a}</p>
							</details>
						{/each}
					</div>
				</section>

				<section class="surface border-border/60 bg-card/50 rounded-2xl border p-7">
					<h2 class="font-display text-xl font-bold">Get {post.app}</h2>
					<StoreButtons
						fixed
						name={post.app}
						playStore={post.playStore}
						appStore={post.appStore}
						class="mt-5"
					/>
				</section>
			</div>

			<aside class="hidden lg:block">
				<div class="sticky top-28 max-h-[calc(100dvh-8rem)] space-y-8 overflow-y-auto overscroll-contain pr-2 [scrollbar-width:thin]">
					<div>
						<p class="font-mono text-xs tracking-wider text-cyan-300 uppercase">At a glance</p>
						<dl class="mt-4 space-y-3 text-sm">
							{#each post.facts as f (f.label)}
								<div>
									<dt class="text-muted-foreground">{f.label}</dt>
									<dd class="font-medium">{f.value}</dd>
								</div>
							{/each}
						</dl>
					</div>
					<nav aria-label="On this page">
						<p class="font-mono text-xs tracking-wider text-cyan-300 uppercase">On this page</p>
						<div class="mt-4 space-y-5">{@render contents()}</div>
					</nav>
				</div>
			</aside>
		</div>
	</article>

	<section class="border-border/60 mt-20 border-t pt-12">
		<h2 class="font-display text-2xl font-bold">More apps I built</h2>
		<div class="mt-6 grid gap-6 md:grid-cols-2">
			{#each related as p (p.path)}
				<PostCard post={p} level={3} />
			{/each}
		</div>
	</section>
</main>

<Footer />
