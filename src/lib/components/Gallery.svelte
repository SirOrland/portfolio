<script lang="ts">
	import { reveal } from '$lib/actions/reveal.js';
	import { galleryItems, galleryCategories } from '$lib/data/gallery.js';

	let activeCategory = $state('All');
	let lightboxItem = $state<(typeof galleryItems)[0] | null>(null);

	const filtered = $derived(
		activeCategory === 'All'
			? galleryItems
			: galleryItems.filter((g) => g.category === activeCategory)
	);
</script>

<section id="gallery" class="py-28 bg-gray-900/50 relative overflow-hidden">
	<div class="absolute inset-0 pointer-events-none opacity-10"
		style="background: radial-gradient(ellipse 70% 50% at 80% 20%, rgba(139,92,246,0.4), transparent)"></div>

	<div class="container mx-auto px-6">
		<!-- Heading -->
		<div class="text-center mb-16" use:reveal>
			<p class="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-3">Showcase</p>
			<h2 class="section-title">Project <span class="text-gradient-blue">Gallery</span></h2>
			<p class="section-subtitle mt-3">Screenshots, designs, multimedia works, and documentation visuals.</p>
			<div class="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
		</div>

		<!-- Category filter -->
		<div class="flex flex-wrap justify-center gap-2 mb-10" use:reveal>
			{#each galleryCategories as cat}
				<button
					onclick={() => (activeCategory = cat)}
					class="px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200"
					class:bg-blue-600={activeCategory === cat}
					class:text-white={activeCategory === cat}
					class:glass={activeCategory !== cat}
					class:text-gray-400={activeCategory !== cat}
					class:hover:text-white={activeCategory !== cat}
				>
					{cat}
				</button>
			{/each}
		</div>

		<!-- Grid -->
		<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
			{#each filtered as item, i (item.id)}
				<button
					class="group text-left glass-card rounded-2xl overflow-hidden hover:border-white/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
					onclick={() => (lightboxItem = item)}
					use:reveal={{ delay: Math.min(i * 80, 400) }}
				>
					<!-- Visual placeholder (replace with actual <img> when available) -->
					<div
						class="h-52 flex items-center justify-center text-6xl relative overflow-hidden bg-gradient-to-br {item.gradient}"
					>
						{item.icon}
						<div class="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
						<!-- Overlay on hover -->
						<div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
							<span class="text-white text-sm font-semibold px-4 py-2 glass rounded-xl">View</span>
						</div>
					</div>

					<!-- Info -->
					<div class="p-5">
						<div class="flex items-center justify-between mb-2">
							<span class="text-xs text-blue-400 font-semibold uppercase tracking-wider">{item.category}</span>
						</div>
						<h3 class="text-base font-bold text-white mb-1.5 group-hover:text-blue-400 transition-colors">
							{item.title}
						</h3>
						<p class="text-gray-500 text-sm leading-relaxed mb-3">{item.description}</p>
						<div class="flex flex-wrap gap-1.5">
							{#each item.tags as tag}
								<span class="px-2 py-0.5 bg-gray-800 rounded-md text-[11px] text-gray-400">{tag}</span>
							{/each}
						</div>
					</div>
				</button>
			{/each}
		</div>
	</div>
</section>

<!-- Simple lightbox -->
{#if lightboxItem}
	<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
	<div
		class="fixed inset-0 z-[100] flex items-center justify-center p-6"
		style="background: rgba(0,0,0,0.85); backdrop-filter: blur(8px)"
		onclick={() => (lightboxItem = null)}
	>
		<div class="glass-card rounded-3xl overflow-hidden max-w-lg w-full anim-scale" onclick={(e) => e.stopPropagation()}>
			<div
				class="h-64 flex items-center justify-center text-8xl bg-gradient-to-br {lightboxItem.gradient}"
			>
				{lightboxItem.icon}
			</div>
			<div class="p-6">
				<span class="text-xs text-blue-400 font-semibold uppercase tracking-wider">{lightboxItem.category}</span>
				<h3 class="text-xl font-black text-white mt-1.5 mb-2">{lightboxItem.title}</h3>
				<p class="text-gray-400 text-sm leading-relaxed mb-4">{lightboxItem.description}</p>
				<div class="flex flex-wrap gap-2 mb-4">
					{#each lightboxItem.tags as tag}
						<span class="px-3 py-1 glass rounded-lg text-xs text-gray-300">{tag}</span>
					{/each}
				</div>
				<button
					onclick={() => (lightboxItem = null)}
					class="w-full py-2.5 glass hover:border-white/20 text-gray-400 hover:text-white rounded-xl text-sm font-medium transition-colors"
				>
					Close
				</button>
			</div>
		</div>
	</div>
{/if}
