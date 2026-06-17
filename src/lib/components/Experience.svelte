<script lang="ts">
	import { reveal } from '$lib/actions/reveal.js';
	import { experiences } from '$lib/data/experience.js';
</script>

<section id="experience" class="py-28 bg-gray-900/50 relative overflow-hidden">
	<div class="absolute inset-0 pointer-events-none opacity-20"
		style="background: radial-gradient(ellipse 50% 40% at 20% 50%, rgba(37,99,235,0.2), transparent)"></div>

	<div class="container mx-auto px-6">
		<!-- Heading -->
		<div class="text-center mb-16" use:reveal>
			<p class="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-3">Career Path</p>
			<h2 class="section-title">My <span class="text-gradient-blue">Experience</span></h2>
			<p class="section-subtitle mt-3">A journey through teaching, development, and creative work.</p>
			<div class="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
		</div>

		<!-- Timeline -->
		<div class="relative max-w-4xl mx-auto">
			<!-- Vertical line -->
			<div class="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600/80 via-violet-500/50 to-transparent lg:-translate-x-px"></div>

			{#each experiences as exp, i}
				<div
					class="relative flex flex-col lg:flex-row gap-8 mb-12 last:mb-0"
					class:lg:flex-row-reverse={i % 2 !== 0}
					use:reveal={{ delay: i * 150 }}
				>
					<!-- Timeline dot -->
					<div
						class="absolute left-6 lg:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full {exp.dot} ring-4 ring-gray-950 z-10 shadow-lg mt-8 lg:mt-6"
					>
						<div class="absolute inset-0 rounded-full {exp.dot} opacity-30 animate-ping"></div>
					</div>

					<!-- Spacer for alternating layout -->
					<div class="hidden lg:block flex-1"></div>

					<!-- Card -->
					<div class="flex-1 ml-14 lg:ml-0 lg:max-w-[calc(50%-2rem)]" class:lg:mr-8={i % 2 === 0} class:lg:ml-8={i % 2 !== 0}>
						<div class="glass-card rounded-2xl p-6 hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5">
							<!-- Role + type badge -->
							<div class="flex items-start justify-between gap-3 mb-3">
								<div>
									<h3 class="text-lg font-bold text-white">{exp.role}</h3>
									<p class="text-blue-400 font-medium text-sm">{exp.company}</p>
								</div>
								<span class="shrink-0 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-xs font-medium">
									{exp.type}
								</span>
							</div>

							<!-- Meta -->
							<div class="flex items-center gap-4 text-xs text-gray-500 mb-4">
								<span class="flex items-center gap-1">
									<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
									</svg>
									{exp.startDate} – {exp.endDate}
								</span>
								<span class="flex items-center gap-1">
									<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
									</svg>
									{exp.location}
								</span>
							</div>

							<p class="text-gray-400 text-sm leading-relaxed mb-4">{exp.description}</p>

							<!-- Responsibilities -->
							<ul class="space-y-1.5 mb-4">
								{#each exp.responsibilities as resp}
									<li class="flex items-start gap-2 text-sm text-gray-400">
										<span class="text-blue-400 mt-0.5 shrink-0">›</span>
										{resp}
									</li>
								{/each}
							</ul>

							<!-- Tech tags -->
							<div class="flex flex-wrap gap-1.5">
								{#each exp.technologies as tech}
									<span class="px-2.5 py-1 rounded-lg text-xs font-medium text-gray-400 bg-gray-800/80">
										{tech}
									</span>
								{/each}
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
