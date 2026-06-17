<script lang="ts">
	import Header from '$lib/components/Header.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import About from '$lib/components/About.svelte';
	import Skills from '$lib/components/Skills.svelte';
	import Projects from '$lib/components/Projects.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import Certifications from '$lib/components/Certifications.svelte';
	import Gallery from '$lib/components/Gallery.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>Orland Anne Christian S. De Ocampo, MSIT — Developer • Educator • Multimedia Creator</title>
</svelte:head>

<Header />

<main>
	<Hero />
	<About />
	<Skills />
	<Projects />
	<Experience />
	<Certifications />
	<Gallery />
	<Contact />
</main>

<Footer />
