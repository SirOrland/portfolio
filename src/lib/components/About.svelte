<script lang="ts">
	import { reveal } from '$lib/actions/reveal.js';

	const highlights = [
		{ icon: '🎓', label: 'IT Instructor', value: '3+ Years' },
		{ icon: '💻', label: 'Projects Delivered', value: '15+' },
		{ icon: '🎬', label: 'Multimedia Works', value: '20+' },
		{ icon: '🌐', label: 'Technologies', value: '12+' }
	];
</script>

<section id="about" class="py-28 bg-gray-950 relative overflow-hidden">
	<!-- Background accent -->
	<div class="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
		style="background: radial-gradient(circle, #2563eb, transparent)"></div>

	<div class="container mx-auto px-6">
		<!-- Section heading -->
		<div class="text-center mb-16" use:reveal>
			<p class="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-3">Who I Am</p>
			<h2 class="section-title">About <span class="text-gradient-blue">Me</span></h2>
			<div class="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
		</div>

		<div class="grid lg:grid-cols-2 gap-16 items-center">
			<!-- Left: Photo placeholder + stats -->
			<div use:reveal={{ delay: 100 }}>
				<div class="relative max-w-md mx-auto lg:mx-0">
					<!-- Photo card -->
					<div class="relative rounded-3xl overflow-hidden shadow-2xl glass-card p-1">
						<div
							class="rounded-[22px] w-full aspect-[4/5] flex items-center justify-center"
							style="background: linear-gradient(160deg, #0f172a 0%, #1e3a8a 50%, #0f4c81 100%)"
						>
							<!--
								Replace with your photo:
								<img src="/profile.jpg" alt="Your Name" class="w-full h-full object-cover rounded-[22px]" />
							-->
							<div class="text-center">
								<div class="text-9xl mb-4">👨‍💻</div>
								<p class="text-blue-300 font-medium">Your Photo Here</p>
								<p class="text-gray-500 text-sm">Replace with profile.jpg</p>
							</div>
						</div>
					</div>

					<!-- Decorative floating card -->
					<div class="absolute -bottom-6 -right-6 glass-card p-4 rounded-2xl shadow-xl w-44">
						<div class="text-xs text-gray-400 mb-1">Currently Working On</div>
						<div class="text-sm font-semibold text-white">SvelteKit + AI Projects</div>
						<div class="flex gap-1 mt-2">
							<span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
							<span class="text-xs text-green-400">Active</span>
						</div>
					</div>
				</div>
			</div>

			<!-- Right: Bio + info -->
			<div class="space-y-6" use:reveal={{ delay: 200 }}>
				<div>
					<h3 class="text-2xl font-bold text-white mb-4">
						Bridging Technology, Education & Creativity
					</h3>
					<div class="space-y-4 text-gray-400 leading-relaxed">
						<p>
							I'm an IT professional based in the Philippines with a passion for building web applications,
							teaching technology, and producing multimedia content. My work spans full-stack development,
							academic instruction, and visual design.
						</p>
						<p>
							As an IT Instructor, I develop curriculum and mentor students through their capstone projects.
							As a freelance developer, I deliver tailored web solutions for clients across education, retail,
							and services. As a multimedia creator, I produce instructional videos, graphics, and
							interactive materials that make learning engaging.
						</p>
						<p>
							I believe technology is most powerful when it's accessible — clean interfaces, clear code,
							and meaningful experiences that solve real problems.
						</p>
					</div>
				</div>

				<!-- Info grid -->
				<div class="grid grid-cols-2 gap-4 pt-2">
					<div class="glass-card p-4">
						<div class="text-xs text-gray-500 uppercase tracking-wider mb-1">Location</div>
						<div class="text-white font-medium">Philippines 🇵🇭</div>
					</div>
					<div class="glass-card p-4">
						<div class="text-xs text-gray-500 uppercase tracking-wider mb-1">Availability</div>
						<div class="text-green-400 font-medium flex items-center gap-1.5">
							<span class="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
							Open to work
						</div>
					</div>
					<div class="glass-card p-4">
						<div class="text-xs text-gray-500 uppercase tracking-wider mb-1">Degree</div>
						<div class="text-white font-medium">BS Information Technology</div>
					</div>
					<div class="glass-card p-4">
						<div class="text-xs text-gray-500 uppercase tracking-wider mb-1">Focus</div>
						<div class="text-white font-medium">Web Dev & Education</div>
					</div>
				</div>

				<!-- Highlights -->
				<div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
					{#each highlights as h}
						<div class="text-center glass-card p-4 rounded-2xl">
							<div class="text-2xl mb-2">{h.icon}</div>
							<div class="text-xl font-black text-white">{h.value}</div>
							<div class="text-xs text-gray-500 mt-0.5">{h.label}</div>
						</div>
					{/each}
				</div>

				<!-- CV button -->
				<div class="flex gap-4 pt-2">
					<a
						href="/resume.pdf"
						download
						class="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5"
					>
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
						</svg>
						Download CV
					</a>
					<button
						onclick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
						class="px-6 py-3 border border-white/10 hover:border-white/20 text-gray-300 hover:text-white font-semibold rounded-xl transition-all duration-300"
					>
						Get In Touch
					</button>
				</div>
			</div>
		</div>
	</div>
</section>
