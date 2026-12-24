<script lang="ts">
	import { independentApps, projects, profile } from '$lib/data/resume';
	import SectionHeading from './SectionHeading.svelte';
	import BlurFade from '$lib/components/ui/BlurFade.svelte';
	import BorderBeam from '$lib/components/ui/BorderBeam.svelte';
	import MagicCard from '$lib/components/ui/MagicCard.svelte';
	import Github from '@lucide/svelte/icons/github';
	import DeviceShots from '$lib/components/ui/DeviceShots.svelte';
	import Tilt from '$lib/components/ui/Tilt.svelte';
	import StoreButtons from '$lib/components/ui/StoreButtons.svelte';
	import Sparkles from '@lucide/svelte/icons/sparkles';
</script>

<section id="projects" class="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
	<SectionHeading
		eyebrow="Independent Apps"
		title="Built, shipped & maintained solo"
		subtitle="Apps I designed, developed, and published on my own — live on the stores right now."
	/>

	<div class="mx-auto grid max-w-md auto-rows-fr gap-6 lg:max-w-none lg:grid-cols-3">
		{#each independentApps as app, i (app.name)}
			<BlurFade class="h-full" delay={0.15 + i * 0.1}>
				<Tilt class="h-full">
					<article
						class="surface border-border/60 bg-card/50 hover:border-cyan-400/40 relative flex h-full flex-col overflow-hidden rounded-2xl border transition-colors"
					>
						<BorderBeam size={80} duration={7} delay={i * 3.5} colorFrom="#00e5ff" colorTo="#2563eb" />

						{#if app.scene}
							<DeviceShots
								name={app.name}
								scene={app.scene}
								accent={app.accent}
								class="border-border/60 border-b"
							/>
						{/if}

						<div class="flex flex-1 flex-col p-6">
							<p
								class="flex items-center gap-2 font-mono text-[11px] tracking-wider text-cyan-300 uppercase"
							>
								<Sparkles class="size-3.5 shrink-0 text-cyan-400" />
								{app.badge}
							</p>

							<h3 class="font-display mt-3 text-2xl font-bold">
								<!-- The link covers the whole card; the store badges sit above it. -->
								<a
									href={app.page}
									rel="external"
									class="after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-cyan-400 focus-visible:after:ring-inset"
								>
									{app.name}
								</a>
							</h3>
							<p class="text-muted-foreground mt-1 text-sm font-medium">{app.tagline}</p>

							<p class="text-muted-foreground mt-4 flex-1 text-sm leading-relaxed text-pretty">
								{app.description}
							</p>

							<div class="mt-5 flex flex-wrap gap-1.5">
								{#each app.tech as tech (tech)}
									<span
										class="border-border/60 bg-secondary/40 text-muted-foreground rounded-full border px-2.5 py-1 font-mono text-[11px]"
									>
										{tech}
									</span>
								{/each}
							</div>

							<StoreButtons
								name={app.name}
								playStore={app.playStore}
								appStore={app.appStore}
								website={app.page}
								class="border-border/60 mt-5 border-t pt-5"
							/>
						</div>
					</article>
				</Tilt>
			</BlurFade>
		{/each}
	</div>

	<div class="mt-24 md:mt-32">
		<SectionHeading
			eyebrow="Selected Work"
			title="Projects I've shipped professionally"
			subtitle="Platforms and apps built for Gazi Group, First Capital Securities, and more."
		/>

		<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{#each projects as project, i (project.name)}
				<BlurFade class="h-full" delay={0.1 + (i % 3) * 0.08}>
					<MagicCard
						class="h-full rounded-2xl border border-border/60"
						gradientColor="#0c1e2e"
						gradientFrom="#0ea5e9"
						gradientTo="#22d3ee"
					>
						<div class="flex h-full flex-col">
							{#if project.scene}
								<DeviceShots
									name={project.name}
									scene={project.scene}
									accent={project.accent}
									class="border-border/60 rounded-t-2xl border-b"
								/>
							{/if}
							<div class="flex flex-1 flex-col p-6">
							<h3 class="font-display text-lg font-bold">{project.name}</h3>
							<p class="mt-0.5 text-xs font-medium tracking-wide text-cyan-300/90 uppercase">
								{project.tagline}
							</p>
							<p class="text-muted-foreground mt-3 flex-1 text-sm leading-relaxed text-pretty">
								{project.description}
							</p>

							<div class="mt-4 flex flex-wrap gap-1.5">
								{#each project.tech as tech (tech)}
									<span
										class="bg-secondary/50 text-muted-foreground rounded-md px-2 py-0.5 font-mono text-[11px]"
									>
										{tech}
									</span>
								{/each}
							</div>

							{#if project.website || project.appStore || project.playStore}
								<StoreButtons
									name={project.name}
									website={project.website}
									appStore={project.appStore}
									playStore={project.playStore}
									class="border-border/60 mt-4 border-t pt-4"
								/>
							{/if}
							</div>
						</div>
					</MagicCard>
				</BlurFade>
			{/each}
		</div>

		<BlurFade delay={0.2}>
			<p class="text-muted-foreground mt-10 text-center text-sm">
				More on
				<a
					href={profile.socials.github}
					target="_blank"
					rel="noopener noreferrer"
					class="text-foreground inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline"
				>
					<Github class="size-3.5" /> GitHub
				</a>
			</p>
		</BlurFade>
	</div>
</section>
