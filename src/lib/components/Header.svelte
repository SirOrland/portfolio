<script lang="ts">
	import { onMount } from 'svelte';

	let scrolled = $state(false);
	let mobileOpen = $state(false);
	let activeSection = $state('hero');

	const navLinks = [
		{ href: 'hero', label: 'Home' },
		{ href: 'about', label: 'About' },
		{ href: 'skills', label: 'Skills' },
		{ href: 'projects', label: 'Projects' },
		{ href: 'experience', label: 'Experience' },
		{ href: 'certifications', label: 'Certs' },
		{ href: 'gallery', label: 'Gallery' },
		{ href: 'contact', label: 'Contact' }
	];

	function scrollToSection(id: string) {
		mobileOpen = false;
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}

	onMount(() => {
		function onScroll() {
			scrolled = window.scrollY > 40;

			const sections = navLinks.map((l) => document.getElementById(l.href)).filter(Boolean) as HTMLElement[];
			let current = 'hero';
			for (const section of sections) {
				if (window.scrollY >= section.offsetTop - 120) {
					current = section.id;
				}
			}
			activeSection = current;
		}

		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});
</script>

<header
	class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
	class:bg-gray-950={scrolled}
	class:shadow-lg={scrolled}
	class:shadow-black={scrolled}
	class:backdrop-blur-md={scrolled}
	class:border-b={scrolled}
	class:border-white={scrolled}
	class:border-opacity-5={scrolled}
>
	<nav class="container mx-auto px-6 py-4 flex items-center justify-between">
		<!-- Logo -->
		<button
			onclick={() => scrollToSection('hero')}
			class="flex items-center gap-2 group"
			aria-label="Go to top"
		>
			<div
				class="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center font-black text-white text-sm shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow"
			>
				P
			</div>
			<span class="font-bold text-white text-lg hidden sm:block">Portfolio</span>
		</button>

		<!-- Desktop nav -->
		<ul class="hidden lg:flex items-center gap-1">
			{#each navLinks as link}
				<li>
					<button
						onclick={() => scrollToSection(link.href)}
						class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
						class:text-blue-400={activeSection === link.href}
						class:bg-blue-500={activeSection === link.href}
						class:bg-opacity-10={activeSection === link.href}
						class:text-gray-400={activeSection !== link.href}
						class:hover:text-white={activeSection !== link.href}
						class:hover:bg-white={activeSection !== link.href}
						class:hover:bg-opacity-5={activeSection !== link.href}
					>
						{link.label}
					</button>
				</li>
			{/each}
		</ul>

		<!-- CTA + Hamburger -->
		<div class="flex items-center gap-3">
			<button
				onclick={() => scrollToSection('contact')}
				class="hidden sm:inline-flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25"
			>
				Hire Me
			</button>

			<!-- Mobile hamburger -->
			<button
				onclick={() => (mobileOpen = !mobileOpen)}
				class="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
				aria-label="Toggle menu"
			>
				<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					{#if mobileOpen}
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
					{:else}
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
					{/if}
				</svg>
			</button>
		</div>
	</nav>

	<!-- Mobile drawer -->
	{#if mobileOpen}
		<div class="lg:hidden border-t border-white/5 bg-gray-950/95 backdrop-blur-md">
			<ul class="container mx-auto px-6 py-4 flex flex-col gap-1">
				{#each navLinks as link}
					<li>
						<button
							onclick={() => scrollToSection(link.href)}
							class="w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors"
							class:text-blue-400={activeSection === link.href}
							class:bg-blue-500={activeSection === link.href}
							class:bg-opacity-10={activeSection === link.href}
							class:text-gray-300={activeSection !== link.href}
							class:hover:bg-white={activeSection !== link.href}
							class:hover:bg-opacity-5={activeSection !== link.href}
						>
							{link.label}
						</button>
					</li>
				{/each}
				<li class="pt-2">
					<button
						onclick={() => scrollToSection('contact')}
						class="w-full px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-colors"
					>
						Hire Me
					</button>
				</li>
			</ul>
		</div>
	{/if}
</header>
