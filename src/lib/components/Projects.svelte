<script lang="ts">
	import { reveal } from '$lib/actions/reveal.js';
	import { projects, projectCategories } from '$lib/data/projects.js';
	import ProjectModal from './ProjectModal.svelte';

	let searchQuery = $state('');
	let selectedCategory = $state('All');
	let sortOrder = $state<'newest' | 'oldest'>('newest');
	let selectedProject = $state<(typeof projects)[0] | null>(null);

	const featuredProjects = $derived(projects.filter((p) => p.featured));

	const filteredProjects = $derived(
		projects
			.filter((p) => {
				const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
				const q = searchQuery.toLowerCase();
				const matchesSearch =
					!q ||
					p.title.toLowerCase().includes(q) ||
					p.description.toLowerCase().includes(q) ||
					p.technologies.some((t) => t.toLowerCase().includes(q));
				return matchesCategory && matchesSearch;
			})
			.sort((a, b) =>
				sortOrder === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
			)
	);

	const categoryGradients: Record<string, string> = {
		'AI / Web App': 'from-purple-500 to-pink-500',
		'Web App': 'from-blue-500 to-cyan-500',
		System: 'from-emerald-500 to-teal-500',
		Education: 'from-yellow-500 to-orange-500',
		Multimedia: 'from-rose-500 to-pink-500',
		Backend: 'from-slate-500 to-gray-400'
	};

	function gradientFor(category: string) {
		return categoryGradients[category] ?? 'from-blue-500 to-blue-700';
	}
</script>

<section id="projects" class="py-28 bg-gray-950 relative overflow-hidden">
	<div class="absolute inset-0 pointer-events-none opacity-20"
		style="background: radial-gradient(ellipse 60% 40% at 80% 60%, rgba(124,58,237,0.2), transparent)"></div>

	<div class="container mx-auto px-6">
		<!-- Heading -->
		<div class="text-center mb-16" use:reveal>
			<p class="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-3">What I've Built</p>
			<h2 class="section-title">My <span class="text-gradient-blue">Projects</span></h2>
			<p class="section-subtitle mt-3">
				A collection of web apps, systems, AI tools, and multimedia works.
				<br class="hidden sm:block" />
				New projects are added by editing <code class="text-blue-400 text-sm font-mono">src/lib/data/projects.js</code>.
			</p>
			<div class="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
		</div>

		<!-- ── Featured projects ── -->
		<div class="mb-20" use:reveal={{ delay: 100 }}>
			<h3 class="text-lg font-semibold text-gray-300 mb-6 flex items-center gap-2">
				<span class="text-yellow-400">⭐</span> Featured Projects
			</h3>
			<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
				{#each featuredProjects as project (project.id)}
					<button
						class="group text-left glass-card rounded-2xl overflow-hidden hover:border-blue-500/40 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
						onclick={() => (selectedProject = project)}
					>
						<!-- Image / placeholder -->
						<div class="h-44 flex items-center justify-center text-5xl relative overflow-hidden
							bg-gradient-to-br {gradientFor(project.category)}">
							💻
							<div class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
							<span
								class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur text-white text-xs font-semibold"
							>
								{project.category}
							</span>
						</div>
						<!-- Content -->
						<div class="p-5">
							<h4 class="font-bold text-white text-base mb-2 group-hover:text-blue-400 transition-colors line-clamp-1">
								{project.title}
							</h4>
							<p class="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">{project.description}</p>
							<div class="flex flex-wrap gap-1.5">
								{#each project.technologies.slice(0, 3) as tech}
									<span class="px-2 py-0.5 glass rounded-md text-xs text-gray-400">{tech}</span>
								{/each}
								{#if project.technologies.length > 3}
									<span class="px-2 py-0.5 glass rounded-md text-xs text-gray-500">+{project.technologies.length - 3}</span>
								{/if}
							</div>
						</div>
					</button>
				{/each}
			</div>
		</div>

		<!-- ── Filter bar ── -->
		<div class="glass-card rounded-2xl p-5 mb-8" use:reveal>
			<div class="flex flex-col sm:flex-row gap-4">
				<!-- Search -->
				<div class="relative flex-1">
					<svg class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
					</svg>
					<input
						type="text"
						placeholder="Search projects, tech, keywords…"
						bind:value={searchQuery}
						class="w-full pl-10 pr-4 py-2.5 bg-gray-800/60 border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-blue-500/50 transition-colors"
					/>
				</div>

				<!-- Sort -->
				<select
					bind:value={sortOrder}
					class="px-4 py-2.5 bg-gray-800/60 border border-white/10 rounded-xl text-gray-300 text-sm focus:outline-none focus:border-blue-500/50 transition-colors cursor-pointer"
				>
					<option value="newest">Newest First</option>
					<option value="oldest">Oldest First</option>
				</select>
			</div>

			<!-- Category filter -->
			<div class="flex flex-wrap gap-2 mt-4">
				{#each projectCategories as cat}
					<button
						onclick={() => (selectedCategory = cat)}
						class="px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
						class:bg-blue-600={selectedCategory === cat}
						class:text-white={selectedCategory === cat}
						class:shadow-lg={selectedCategory === cat}
						class:bg-gray-800={selectedCategory !== cat}
						class:text-gray-400={selectedCategory !== cat}
						class:hover:bg-gray-700={selectedCategory !== cat}
					>
						{cat}
					</button>
				{/each}
			</div>
		</div>

		<!-- ── All projects grid ── -->
		{#if filteredProjects.length === 0}
			<div class="text-center py-16 text-gray-600" use:reveal>
				<div class="text-5xl mb-4">🔍</div>
				<p class="text-lg">No projects match your search.</p>
				<button
					onclick={() => { searchQuery = ''; selectedCategory = 'All'; }}
					class="mt-4 text-blue-400 hover:text-blue-300 text-sm font-medium"
				>
					Clear filters
				</button>
			</div>
		{:else}
			<div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
				{#each filteredProjects as project, i (project.id)}
					<button
						class="group text-left glass-card rounded-2xl overflow-hidden hover:border-white/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
						onclick={() => (selectedProject = project)}
						use:reveal={{ delay: Math.min(i * 80, 400) }}
					>
						<!-- Mini image -->
						<div class="h-32 flex items-center justify-center text-4xl relative
							bg-gradient-to-br {gradientFor(project.category)}">
							💻
							<div class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
							{#if project.featured}
								<span class="absolute top-2 right-2 text-yellow-400 text-xs">⭐</span>
							{/if}
						</div>
						<!-- Content -->
						<div class="p-4">
							<span class="text-xs text-blue-400 font-medium">{project.category}</span>
							<h4 class="font-bold text-white text-sm mt-1 mb-2 line-clamp-1 group-hover:text-blue-400 transition-colors">
								{project.title}
							</h4>
							<p class="text-gray-500 text-xs leading-relaxed line-clamp-2">{project.description}</p>
							<div class="flex gap-1 mt-3">
								{#each project.technologies.slice(0, 2) as tech}
									<span class="px-1.5 py-0.5 bg-gray-800 rounded text-[10px] text-gray-400">{tech}</span>
								{/each}
							</div>
						</div>
					</button>
				{/each}
			</div>
			<p class="text-center text-gray-600 text-sm mt-8">
				Showing {filteredProjects.length} of {projects.length} projects
			</p>
		{/if}
	</div>
</section>

<!-- Project detail modal -->
{#if selectedProject}
	<ProjectModal project={selectedProject} onClose={() => (selectedProject = null)} />
{/if}
