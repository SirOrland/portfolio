<script lang="ts">
	import { onMount } from 'svelte';
	import { reveal } from '$lib/actions/reveal.js';
	import { skillCategories } from '$lib/data/skills.js';

	let sectionEl: HTMLElement;
	let animated = $state(false);

	onMount(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					animated = true;
					observer.disconnect();
				}
			},
			{ threshold: 0.2 }
		);
		observer.observe(sectionEl);
		return () => observer.disconnect();
	});
</script>

<section id="skills" class="py-28 bg-gray-900/50 relative overflow-hidden" bind:this={sectionEl}>
	<div class="absolute inset-0 opacity-30 pointer-events-none"
		style="background: radial-gradient(ellipse 80% 50% at 50% 0%, rgba(37,99,235,0.15), transparent)"></div>

	<div class="container mx-auto px-6">
		<!-- Heading -->
		<div class="text-center mb-16" use:reveal>
			<p class="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-3">What I Know</p>
			<h2 class="section-title">Technical <span class="text-gradient-blue">Skills</span></h2>
			<p class="section-subtitle mt-3">A diverse toolkit spanning frontend, backend, and creative tools.</p>
			<div class="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
		</div>

		<!-- Skill category cards -->
		<div class="grid lg:grid-cols-3 gap-8">
			{#each skillCategories as category, ci}
				<div
					class="glass-card p-8 rounded-3xl hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
					use:reveal={{ delay: ci * 150 }}
				>
					<!-- Card header -->
					<div class="flex items-center gap-3 mb-8">
						<div
							class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-gradient-to-br {category.gradient} shadow-lg"
						>
							{category.icon}
						</div>
						<div>
							<h3 class="text-xl font-bold text-white">{category.title}</h3>
							<p class="text-sm text-gray-500">{category.skills.length} skills</p>
						</div>
					</div>

					<!-- Skill bars -->
					<div class="space-y-5">
						{#each category.skills as skill}
							<div>
								<div class="flex justify-between items-center mb-2">
									<span class="text-sm font-medium text-gray-300">{skill.name}</span>
									<span class="text-xs font-semibold text-gray-500">{skill.level}%</span>
								</div>
								<div class="h-2 bg-gray-800 rounded-full overflow-hidden">
									<div
										class="h-full rounded-full bg-gradient-to-r {category.gradient} bar-fill"
										style="width: {animated ? skill.level : 0}%"
									></div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			{/each}
		</div>

		<!-- Tools / tech logos row -->
		<div class="mt-16 text-center" use:reveal={{ delay: 300 }}>
			<p class="text-gray-500 text-sm mb-6 uppercase tracking-wider">Also familiar with</p>
			<div class="flex flex-wrap justify-center gap-3">
				{#each ['TypeScript', 'REST APIs', 'Vercel', 'Netlify', 'GitHub Actions', 'VS Code', 'Postman', 'Bootstrap', 'jQuery', 'WordPress'] as tool}
					<span class="px-4 py-2 glass rounded-xl text-sm text-gray-400 hover:text-white hover:border-blue-500/30 transition-colors cursor-default">
						{tool}
					</span>
				{/each}
			</div>
		</div>
	</div>
</section>
