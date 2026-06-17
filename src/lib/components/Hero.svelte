<script lang="ts">
	import { onMount } from 'svelte';

	let canvas: HTMLCanvasElement;
	let displayText = $state('');
	let cursorVisible = $state(true);

	const roles = ['Web Developer', 'IT Instructor', 'Multimedia Designer', 'System Developer'];

	onMount(() => {
		let roleIndex = 0;
		let charIndex = 0;
		let isDeleting = false;
		let timeout: ReturnType<typeof setTimeout>;

		const cursorInterval = setInterval(() => {
			cursorVisible = !cursorVisible;
		}, 530);

		function type() {
			const current = roles[roleIndex];
			if (isDeleting) {
				charIndex--;
				displayText = current.substring(0, charIndex);
				if (charIndex === 0) {
					isDeleting = false;
					roleIndex = (roleIndex + 1) % roles.length;
					timeout = setTimeout(type, 400);
				} else {
					timeout = setTimeout(type, 45);
				}
			} else {
				charIndex++;
				displayText = current.substring(0, charIndex);
				if (charIndex === current.length) {
					timeout = setTimeout(() => {
						isDeleting = true;
						type();
					}, 2000);
				} else {
					timeout = setTimeout(type, 95);
				}
			}
		}

		timeout = setTimeout(type, 800);

		// ── Particle canvas ──
		const ctx = canvas.getContext('2d')!;
		let animId: number;

		function resize() {
			canvas.width = canvas.offsetWidth;
			canvas.height = canvas.offsetHeight;
		}
		resize();
		window.addEventListener('resize', resize, { passive: true });

		interface Dot {
			x: number;
			y: number;
			vx: number;
			vy: number;
			r: number;
			o: number;
		}
		const dots: Dot[] = Array.from({ length: 75 }, () => ({
			x: Math.random() * canvas.width,
			y: Math.random() * canvas.height,
			vx: (Math.random() - 0.5) * 0.35,
			vy: (Math.random() - 0.5) * 0.35,
			r: Math.random() * 1.8 + 0.4,
			o: Math.random() * 0.35 + 0.1
		}));

		function draw() {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			for (let i = 0; i < dots.length; i++) {
				const d = dots[i];
				d.x += d.vx;
				d.y += d.vy;
				if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
				if (d.y < 0 || d.y > canvas.height) d.vy *= -1;

				ctx.beginPath();
				ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(96,165,250,${d.o})`;
				ctx.fill();

				for (let j = i + 1; j < dots.length; j++) {
					const e = dots[j];
					const dx = d.x - e.x;
					const dy = d.y - e.y;
					const dist = Math.hypot(dx, dy);
					if (dist < 110) {
						ctx.beginPath();
						ctx.moveTo(d.x, d.y);
						ctx.lineTo(e.x, e.y);
						ctx.strokeStyle = `rgba(59,130,246,${0.1 * (1 - dist / 110)})`;
						ctx.lineWidth = 0.5;
						ctx.stroke();
					}
				}
			}
			animId = requestAnimationFrame(draw);
		}
		draw();

		return () => {
			clearInterval(cursorInterval);
			clearTimeout(timeout);
			cancelAnimationFrame(animId);
			window.removeEventListener('resize', resize);
		};
	});

	function scrollTo(id: string) {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<section id="hero" class="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">
	<!-- Particle canvas -->
	<canvas bind:this={canvas} class="absolute inset-0 w-full h-full pointer-events-none"></canvas>

	<!-- Gradient overlays -->
	<div class="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-transparent to-purple-950/20 pointer-events-none"></div>
	<div class="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-gray-950 to-transparent pointer-events-none"></div>

	<!-- Floating decorative blobs -->
	<div
		class="absolute top-24 right-[5%] w-72 h-72 rounded-full pointer-events-none opacity-20 blur-3xl animate-float"
		style="background: radial-gradient(circle, #2563eb, transparent)"
	></div>
	<div
		class="absolute bottom-32 left-[5%] w-96 h-96 rounded-full pointer-events-none opacity-10 blur-3xl animate-float-slow"
		style="background: radial-gradient(circle, #7c3aed, transparent)"
	></div>

	<!-- Main content -->
	<div class="relative z-10 container mx-auto px-6 pt-24 pb-16">
		<div class="flex flex-col lg:flex-row items-center justify-between gap-16">

			<!-- ── Text side ── -->
			<div class="flex-1 text-center lg:text-left max-w-2xl">
				<!-- Availability badge -->
				<div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-7 anim-fade">
					<span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
					Available for opportunities
				</div>

				<!-- Name -->
				<h1 class="text-5xl lg:text-7xl font-black text-white leading-tight mb-4 anim-fade-up">
					Hi, I'm <br /><span class="text-gradient">Your Name</span>
				</h1>

				<!-- Typing role -->
				<div class="text-2xl lg:text-3xl font-semibold text-gray-300 mb-6 h-10 anim-fade-up" style="animation-delay:0.1s">
					<span class="text-blue-400 font-mono">{displayText}</span><span
						class="text-blue-400 font-mono transition-opacity"
						class:opacity-0={!cursorVisible}>|</span
					>
				</div>

				<!-- Tagline -->
				<p
					class="text-gray-400 text-lg leading-relaxed mb-10 anim-fade-up"
					style="animation-delay:0.2s"
				>
					Passionate about building elegant web applications, educating the next generation of IT professionals,
					and creating compelling multimedia experiences.
				</p>

				<!-- CTA buttons -->
				<div
					class="flex flex-wrap gap-4 justify-center lg:justify-start anim-fade-up"
					style="animation-delay:0.3s"
				>
					<button
						onclick={() => scrollTo('projects')}
						class="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 active:translate-y-0"
					>
						View Projects
					</button>
					<a
						href="/resume.pdf"
						download
						class="px-8 py-3.5 glass text-white font-semibold rounded-xl hover:-translate-y-0.5 transition-all duration-300 hover:border-white/20"
					>
						Download Resume
					</a>
					<button
						onclick={() => scrollTo('contact')}
						class="px-8 py-3.5 border border-blue-500/40 hover:border-blue-400 text-blue-400 hover:text-blue-300 font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5"
					>
						Contact Me
					</button>
				</div>

				<!-- Stats row -->
				<div
					class="flex gap-8 mt-14 justify-center lg:justify-start anim-fade-up"
					style="animation-delay:0.45s"
				>
					<div class="text-center">
						<div class="text-3xl font-black text-white">3+</div>
						<div class="text-xs text-gray-500 mt-0.5 uppercase tracking-wider">Years Teaching</div>
					</div>
					<div class="w-px bg-white/10"></div>
					<div class="text-center">
						<div class="text-3xl font-black text-white">15+</div>
						<div class="text-xs text-gray-500 mt-0.5 uppercase tracking-wider">Projects Built</div>
					</div>
					<div class="w-px bg-white/10"></div>
					<div class="text-center">
						<div class="text-3xl font-black text-white">50+</div>
						<div class="text-xs text-gray-500 mt-0.5 uppercase tracking-wider">Students Mentored</div>
					</div>
				</div>
			</div>

			<!-- ── Photo side ── -->
			<div class="flex-shrink-0 anim-fade" style="animation-delay:0.25s">
				<div class="relative">
					<!-- Outer glow ring -->
					<div
						class="absolute inset-0 rounded-full opacity-30 blur-2xl scale-110"
						style="background: radial-gradient(circle, #2563eb, #7c3aed)"
					></div>

					<!-- Profile circle (replace inner content with <img> when ready) -->
					<div
						class="relative w-60 h-60 lg:w-72 lg:h-72 rounded-full flex items-center justify-center shadow-2xl animate-float"
						style="background: linear-gradient(135deg, #1e40af, #0f4c81, #1e3a8a); ring: 4px solid rgba(59,130,246,0.2)"
					>
						<!--
							Replace with your photo:
							<img src="/profile.jpg" alt="Your Name" class="w-full h-full object-cover rounded-full" />
						-->
						<span class="text-white text-7xl font-black select-none">YN</span>
					</div>

					<!-- Floating tech badges -->
					<div
						class="absolute -top-3 -right-3 w-14 h-14 glass rounded-2xl flex items-center justify-center text-2xl shadow-xl animate-float-delayed"
					>⚡</div>
					<div
						class="absolute -bottom-3 -left-3 w-14 h-14 glass rounded-2xl flex items-center justify-center text-2xl shadow-xl animate-float-slow"
					>🎓</div>
					<div
						class="absolute top-1/2 -translate-y-1/2 -left-8 w-12 h-12 glass rounded-xl flex items-center justify-center text-xl shadow-xl animate-float"
					>💻</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Scroll indicator -->
	<button
		onclick={() => scrollTo('about')}
		class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 hover:text-blue-400 transition-colors duration-300 group"
		aria-label="Scroll down"
	>
		<span class="text-[10px] font-semibold tracking-[0.2em] uppercase">Scroll</span>
		<div class="w-6 h-10 border-2 border-current rounded-full flex items-start justify-center p-1.5">
			<div class="w-1 h-2 bg-current rounded-full animate-bounce"></div>
		</div>
	</button>
</section>
