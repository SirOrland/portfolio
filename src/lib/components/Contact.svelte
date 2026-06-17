<script lang="ts">
	import { reveal } from '$lib/actions/reveal.js';

	let name = $state('');
	let email = $state('');
	let subject = $state('');
	let message = $state('');
	let status = $state<'idle' | 'sending' | 'success' | 'error'>('idle');
	let errors = $state<Record<string, string>>({});

	function validate() {
		const e: Record<string, string> = {};
		if (!name.trim()) e.name = 'Name is required.';
		if (!email.trim()) e.email = 'Email is required.';
		else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email.';
		if (!message.trim()) e.message = 'Message is required.';
		errors = e;
		return Object.keys(e).length === 0;
	}

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (!validate()) return;
		status = 'sending';

		// Replace the action URL below with your FormSpree endpoint:
		// https://formspree.io/f/YOUR_ID
		// Or use Netlify Forms by adding netlify attribute to <form>
		try {
			await new Promise((res) => setTimeout(res, 1000)); // simulated delay
			// const res = await fetch('https://formspree.io/f/YOUR_ID', {
			//   method: 'POST',
			//   body: JSON.stringify({ name, email, subject, message }),
			//   headers: { 'Content-Type': 'application/json', Accept: 'application/json' }
			// });
			// if (!res.ok) throw new Error();
			status = 'success';
			name = email = subject = message = '';
		} catch {
			status = 'error';
		}
	}

	const contactLinks = [
		{
			icon: '✉️',
			label: 'Email',
			value: 'oacdeocampo19@gmail.com',
			href: 'mailto:oacdeocampo19@gmail.com',
			color: 'from-blue-500 to-cyan-500'
		},
		{
			icon: '🐙',
			label: 'GitHub',
			value: 'github.com/sirOrland',
			href: 'https://github.com/sirOrland',
			color: 'from-gray-600 to-gray-500'
		},
		{
			icon: '💼',
			label: 'LinkedIn',
			value: 'linkedin.com/in/orland-anne-christian-de-ocampo-05859a3bb',
			href: 'https://linkedin.com/in/orland-anne-christian-de-ocampo-05859a3bb',
			color: 'from-blue-600 to-blue-500'
		},
		{
			icon: '📘',
			label: 'Facebook',
			value: 'facebook.com/OrlandAnneChristian19',
			href: 'https://facebook.com/OrlandAnneChristian19',
			color: 'from-blue-700 to-blue-600'
		}
	];
</script>

<section id="contact" class="py-28 bg-gray-950 relative overflow-hidden">
	<div class="absolute inset-0 pointer-events-none"
		style="background: radial-gradient(ellipse 60% 50% at 50% 0%, rgba(37,99,235,0.12), transparent)"></div>

	<div class="container mx-auto px-6">
		<!-- Heading -->
		<div class="text-center mb-16" use:reveal>
			<p class="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-3">Let's Talk</p>
			<h2 class="section-title">Get In <span class="text-gradient-blue">Touch</span></h2>
			<p class="section-subtitle mt-3">
				Have a project in mind, want to collaborate, or just want to say hello?
				I'd love to hear from you.
			</p>
			<div class="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
		</div>

		<div class="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

			<!-- Left: Contact info -->
			<div class="space-y-5" use:reveal={{ delay: 100 }}>
				<div class="glass-card rounded-2xl p-6 mb-6">
					<h3 class="text-xl font-bold text-white mb-2">Let's build something together</h3>
					<p class="text-gray-400 text-sm leading-relaxed">
						I'm open to freelance projects, full-time opportunities, collaborations, and educational partnerships.
						Reach out via the form or through any of my channels below.
					</p>
				</div>

				{#each contactLinks as link}
					<a
						href={link.href}
						target="_blank"
						rel="noopener noreferrer"
						class="flex items-center gap-4 glass-card rounded-2xl p-4 hover:border-white/20 hover:-translate-y-0.5 transition-all duration-300 group"
					>
						<div
							class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 bg-gradient-to-br {link.color} shadow-md"
						>
							{link.icon}
						</div>
						<div>
							<div class="text-xs text-gray-500 uppercase tracking-wider">{link.label}</div>
							<div class="text-white font-medium text-sm group-hover:text-blue-400 transition-colors">{link.value}</div>
						</div>
						<svg class="w-4 h-4 text-gray-600 group-hover:text-blue-400 transition-colors ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
						</svg>
					</a>
				{/each}

				<a
					href="/resume.pdf"
					download
					class="flex items-center justify-center gap-2 w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 mt-2"
				>
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
					</svg>
					Download Resume / CV
				</a>
			</div>

			<!-- Right: Contact form -->
			<div use:reveal={{ delay: 200 }}>
				<form onsubmit={handleSubmit} class="glass-card rounded-2xl p-8 space-y-5">
					<!-- Name -->
					<div>
						<label for="name" class="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
						<input
							id="name"
							type="text"
							bind:value={name}
							placeholder="Your full name"
							class="w-full px-4 py-3 bg-gray-800/60 border rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none transition-colors"
							class:border-red-500={errors.name}
							class:border-white={!errors.name}
							class:border-opacity-10={!errors.name}
							class:focus:border-blue-500={!errors.name}
						/>
						{#if errors.name}<p class="text-red-400 text-xs mt-1">{errors.name}</p>{/if}
					</div>

					<!-- Email -->
					<div>
						<label for="email" class="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
						<input
							id="email"
							type="email"
							bind:value={email}
							placeholder="your@email.com"
							class="w-full px-4 py-3 bg-gray-800/60 border rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none transition-colors"
							class:border-red-500={errors.email}
							class:border-white={!errors.email}
							class:border-opacity-10={!errors.email}
						/>
						{#if errors.email}<p class="text-red-400 text-xs mt-1">{errors.email}</p>{/if}
					</div>

					<!-- Subject -->
					<div>
						<label for="subject" class="block text-sm font-medium text-gray-300 mb-2">Subject <span class="text-gray-600">(optional)</span></label>
						<input
							id="subject"
							type="text"
							bind:value={subject}
							placeholder="Project inquiry, collaboration, etc."
							class="w-full px-4 py-3 bg-gray-800/60 border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-blue-500/50 transition-colors"
						/>
					</div>

					<!-- Message -->
					<div>
						<label for="message" class="block text-sm font-medium text-gray-300 mb-2">Message</label>
						<textarea
							id="message"
							rows="5"
							bind:value={message}
							placeholder="Tell me about your project or what you'd like to discuss…"
							class="w-full px-4 py-3 bg-gray-800/60 border rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none transition-colors resize-none"
							class:border-red-500={errors.message}
							class:border-white={!errors.message}
							class:border-opacity-10={!errors.message}
						></textarea>
						{#if errors.message}<p class="text-red-400 text-xs mt-1">{errors.message}</p>{/if}
					</div>

					<!-- Submit -->
					<button
						type="submit"
						disabled={status === 'sending'}
						class="w-full py-3.5 font-semibold rounded-xl transition-all duration-300 disabled:opacity-60"
						class:bg-blue-600={status !== 'success'}
						class:hover:bg-blue-500={status !== 'success'}
						class:hover:shadow-lg={status !== 'success'}
						class:text-white={true}
						class:bg-green-600={status === 'success'}
					>
						{#if status === 'sending'}
							<span class="flex items-center justify-center gap-2">
								<svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
									<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
									<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
								</svg>
								Sending…
							</span>
						{:else if status === 'success'}
							✅ Message Sent!
						{:else if status === 'error'}
							❌ Failed — Try Again
						{:else}
							Send Message
						{/if}
					</button>

					{#if status === 'success'}
						<p class="text-center text-green-400 text-sm">
							Thanks! I'll get back to you as soon as possible.
						</p>
					{/if}

					<p class="text-center text-gray-600 text-xs">
						💡 To enable email delivery, add your <a href="https://formspree.io" target="_blank" rel="noopener" class="text-blue-500 hover:text-blue-400">FormSpree</a> endpoint to the form action.
					</p>
				</form>
			</div>
		</div>
	</div>
</section>
