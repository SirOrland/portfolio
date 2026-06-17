<script lang="ts">
	import { reveal } from '$lib/actions/reveal.js';
	import { certifications, certificationCategories } from '$lib/data/certifications.js';

	let activeCategory = $state('All');

	const filtered = $derived(
		activeCategory === 'All'
			? certifications
			: certifications.filter((c) => c.category === activeCategory)
	);
</script>

<section id="certifications" class="py-28 bg-gray-950 relative overflow-hidden">
	<div class="absolute inset-0 pointer-events-none opacity-15"
		style="background: radial-gradient(ellipse 60% 40% at 50% 100%, rgba(37,99,235,0.3), transparent)"></div>

	<div class="container mx-auto px-6">
		<!-- Heading -->
		<div class="text-center mb-16" use:reveal>
			<p class="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-3">Credentials</p>
			<h2 class="section-title">Certifications & <span class="text-gradient-blue">Achievements</span></h2>
			<p class="section-subtitle mt-3">Formal credentials from TESDA, Coursera, and academic institutions.</p>
			<div class="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
		</div>

		<!-- Category filter -->
		<div class="flex flex-wrap justify-center gap-2 mb-10" use:reveal>
			{#each certificationCategories as cat}
				<button
					onclick={() => (activeCategory = cat)}
					class="px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200"
					class:bg-blue-600={activeCategory === cat}
					class:text-white={activeCategory === cat}
					class:shadow-lg={activeCategory === cat}
					class:shadow-blue-500={activeCategory === cat}
					class:shadow-opacity-25={activeCategory === cat}
					class:glass={activeCategory !== cat}
					class:text-gray-400={activeCategory !== cat}
					class:hover:text-white={activeCategory !== cat}
				>
					{cat}
				</button>
			{/each}
		</div>

		<!-- Grid -->
		<div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
			{#each filtered as cert, i (cert.id)}
				<div
					class="glass-card rounded-2xl p-6 hover:border-white/20 hover:-translate-y-1 transition-all duration-300 group"
					use:reveal={{ delay: Math.min(i * 80, 400) }}
				>
					<!-- Icon badge -->
					<div
						class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4 bg-gradient-to-br {cert.color} shadow-lg"
					>
						{cert.icon}
					</div>

					<!-- Category pill -->
					<span class="text-xs font-semibold text-blue-400 uppercase tracking-wider">{cert.category}</span>

					<!-- Title -->
					<h3 class="text-base font-bold text-white mt-1.5 mb-2 leading-snug group-hover:text-blue-300 transition-colors">
						{cert.title}
					</h3>

					<!-- Issuer + date -->
					<p class="text-sm text-gray-500 leading-snug mb-3">{cert.issuer}</p>
					<p class="text-gray-400 text-xs leading-relaxed mb-4">{cert.description}</p>

					<!-- Footer -->
					<div class="flex items-center justify-between">
						<span class="text-xs text-gray-600 font-medium">{cert.date}</span>
						{#if cert.credentialUrl}
							<a
								href={cert.credentialUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors"
							>
								View →
							</a>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
