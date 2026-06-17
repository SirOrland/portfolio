<script lang="ts">
	const year = new Date().getFullYear();

	const quickLinks = [
		{ label: 'About', id: 'about' },
		{ label: 'Skills', id: 'skills' },
		{ label: 'Projects', id: 'projects' },
		{ label: 'Experience', id: 'experience' },
		{ label: 'Certifications', id: 'certifications' },
		{ label: 'Contact', id: 'contact' }
	];

	const socials = [
		{ label: 'GitHub', icon: '🐙', href: 'https://github.com/sirOrland' },
		{ label: 'LinkedIn', icon: '💼', href: 'https://www.linkedin.com/in/orland-anne-christian-de-ocampo-05859a3bb/' },
		{ label: 'Facebook', icon: '📘', href: 'https://www.facebook.com/OrlandAnneChristian19/' },
		{ label: 'Email', icon: '✉️', href: 'mailto:oacdeocampo19@email.com' }
	];

	function scrollTo(id: string) {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<footer class="bg-gray-950 border-t border-white/5 pt-16 pb-8">
	<div class="container mx-auto px-6">
		<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

			<!-- Brand -->
			<div class="lg:col-span-2">
				<div class="flex items-center gap-2 mb-4">
					<div class="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center font-black text-white text-sm shadow-lg">
						P
					</div>
					<span class="font-bold text-white text-lg">Orland Anne Christian S. De Ocampo, MSIT</span>
				</div>
				<p class="text-gray-500 text-sm leading-relaxed max-w-xs">
					Web Developer · IT Instructor · Multimedia Designer · System Developer
					based in the Philippines. Open to freelance and full-time opportunities.
				</p>
				<div class="flex gap-3 mt-5">
					{#each socials as s}
						<a
							href={s.href}
							target="_blank"
							rel="noopener noreferrer"
							class="w-10 h-10 glass rounded-xl flex items-center justify-center text-lg hover:border-blue-500/30 hover:-translate-y-0.5 transition-all duration-200"
							aria-label={s.label}
						>
							{s.icon}
						</a>
					{/each}
				</div>
			</div>

			<!-- Quick links -->
			<div>
				<h4 class="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
				<ul class="space-y-2.5">
					{#each quickLinks as link}
						<li>
							<button
								onclick={() => scrollTo(link.id)}
								class="text-gray-500 hover:text-blue-400 text-sm transition-colors"
							>
								{link.label}
							</button>
						</li>
					{/each}
				</ul>
			</div>

			<!-- Contact snippet -->
			<div>
				<h4 class="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h4>
				<ul class="space-y-2.5 text-sm text-gray-500">
					<li>
						<a href="mailto:oacdeocampo19@email.com" class="hover:text-blue-400 transition-colors">
							oacdeocampo19@email.com
						</a>
					</li>
					<li>Philippines 🇵🇭</li>
					<li class="flex items-center gap-1.5">
						<span class="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
						<span class="text-green-400">Available for work</span>
					</li>
				</ul>

				<a
					href="/resume.pdf"
					download
					class="inline-flex items-center gap-2 mt-5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition-colors"
				>
					↓ Download CV
				</a>
			</div>
		</div>

		<!-- Divider -->
		<div class="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
			<p class="text-gray-600 text-xs">
				© {year} Orland Anne Christian S. De Ocampo, MSIT. All rights reserved.
			</p>
			<p class="text-gray-700 text-xs">
				Built with <span class="text-blue-500">SvelteKit</span> + <span class="text-blue-500">Tailwind CSS</span> · Deployed on <span class="text-blue-500">Vercel</span>
			</p>
		</div>	
	</div>
</footer>
