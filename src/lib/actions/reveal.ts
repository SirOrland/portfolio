interface RevealOptions {
	threshold?: number;
	delay?: number;
}

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	const { threshold = 0.12, delay = 0 } = options;

	node.classList.add('reveal');
	if (delay === 100) node.classList.add('reveal-delay-1');
	else if (delay === 200) node.classList.add('reveal-delay-2');
	else if (delay === 300) node.classList.add('reveal-delay-3');
	else if (delay === 400) node.classList.add('reveal-delay-4');
	else if (delay === 500) node.classList.add('reveal-delay-5');

	const observer = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting) {
				node.classList.add('visible');
				observer.unobserve(node);
			}
		},
		{ threshold }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
