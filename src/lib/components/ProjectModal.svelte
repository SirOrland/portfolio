<script lang="ts">
	interface Project {
		id: number;
		title: string;
		description: string;
		longDescription: string;
		technologies: string[];
		image: string;
		github: string;
		liveDemo: string;
		category: string;
		featured: boolean;
		date: string;
	}

	let { project, onClose }: { project: Project; onClose: () => void } = $props();

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) onClose();
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') onClose();
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<!-- Backdrop -->
<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
<div
	class="fixed inset-0 z-[100] flex items-center justify-center p-4"
	style="background: rgba(0,0,0,0.75); backdrop-filter: blur(6px)"
	onclick={handleBackdropClick}
>
	<!-- Modal panel -->
	<div
		class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl p-8 anim-scale"
		style="background: rgba(15,23,42,0.95); border-color: rgba(255,255,255,0.12)"
	>
		<!-- Close button -->
		<button
			onclick={onClose}
			class="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
			aria-label="Close modal"
		>
			<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
			</svg>
		</button>

		<!-- Image / placeholder -->
		<div
			class="w-full h-48 rounded-2xl mb-6 flex items-center justify-center text-5xl"
			style="background: linear-gradient(135deg, #1e3a8a, #0f4c81)"
		>
			{#if project.image}
				<img src={project.image} alt={project.title} class="w-full h-full object-cover rounded-2xl" />
			{:else}
				💻
			{/if}
		</div>

		<!-- Category + date -->
		<div class="flex items-center gap-3 mb-3">
			<span class="px-3 py-1 rounded-full bg-blue-500/15 text-blue-400 text-xs font-semibold border border-blue-500/20">
				{project.category}
			</span>
			<span class="text-gray-500 text-xs">{project.date}</span>
			{#if project.featured}
				<span class="px-2 py-1 rounded-full bg-yellow-500/15 text-yellow-400 text-xs font-semibold border border-yellow-500/20">
					⭐ Featured
				</span>
			{/if}
		</div>

		<!-- Title -->
		<h2 class="text-2xl font-black text-white mb-4">{project.title}</h2>

		<!-- Long description -->
		<p class="text-gray-400 leading-relaxed mb-6">{project.longDescription}</p>

		<!-- Tech stack -->
		<div class="mb-6">
			<h4 class="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">Tech Stack</h4>
			<div class="flex flex-wrap gap-2">
				{#each project.technologies as tech}
					<span class="px-3 py-1.5 glass rounded-lg text-sm text-gray-300 font-medium">{tech}</span>
				{/each}
			</div>
		</div>

		<!-- Links -->
		<div class="flex gap-3">
			{#if project.liveDemo}
				<a
					href={project.liveDemo}
					target="_blank"
					rel="noopener noreferrer"
					class="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25"
				>
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
					</svg>
					Live Demo
				</a>
			{/if}
			{#if project.github}
				<a
					href={project.github}
					target="_blank"
					rel="noopener noreferrer"
					class="flex-1 flex items-center justify-center gap-2 py-3 glass hover:border-white/20 text-gray-300 hover:text-white font-semibold rounded-xl transition-all duration-200"
				>
					<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
						<path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
					</svg>
					GitHub
				</a>
			{/if}
		</div>
	</div>
</div>
