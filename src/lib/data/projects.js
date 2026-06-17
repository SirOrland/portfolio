/**
 * Projects data — add new projects here to have them automatically rendered.
 * The UI reads from this file; no component changes needed.
 */

export const projects = [
	{
		id: 1,
		title: 'EduSlide AI — Presentation Generator',
		description:
			'Full-stack AI-powered presentation generator that transforms prompts into polished PowerPoint slides using GPT-4o and PptxGenJS.',
		longDescription:
			'A sophisticated AI presentation generator built with Next.js 15 App Router and the Vercel AI SDK. Users provide a topic and the system generates structured slide content via GPT-4o, selects appropriate layouts, and produces a ready-to-download PPTX file. Features real-time streaming responses, multiple professional themes, and support for 5–20 slide decks.',
		technologies: ['Next.js 15', 'GPT-4o', 'PptxGenJS', 'TypeScript', 'Tailwind CSS', 'Vercel AI SDK'],
		image: '',
		github: 'https://github.com/username/eduslide-ai',
		liveDemo: 'https://eduslide-ai.vercel.app',
		category: 'AI / Web App',
		featured: true,
		date: '2024-12'
	},
	{
		id: 2,
		title: 'HR Leave & Attendance System',
		description:
			'Full-featured HR management system for tracking employee leave requests, approvals, attendance, and generating analytics reports.',
		longDescription:
			'Comprehensive HR platform featuring multi-role workflows (employee, manager, HR admin), real-time leave balance tracking, QR-based attendance logging, and rich dashboard analytics. Built with SvelteKit, Neon PostgreSQL, and Tailwind CSS. Supports email notifications and monthly PDF report exports.',
		technologies: ['SvelteKit', 'Neon PostgreSQL', 'Tailwind CSS', 'TypeScript', 'Node.js'],
		image: '',
		github: 'https://github.com/username/hr-leave-system',
		liveDemo: '',
		category: 'Web App',
		featured: true,
		date: '2024-11'
	},
	{
		id: 3,
		title: 'Personal Portfolio Website',
		description:
			'This very portfolio — a modern, animated SvelteKit portfolio with glassmorphism design, particle canvas, and filterable project showcase.',
		longDescription:
			'A highly polished personal portfolio built with SvelteKit + Svelte 5 runes, Tailwind CSS, and TypeScript. Features an animated particle canvas hero, smooth scroll-reveal animations, a fully filterable/searchable project grid, interactive timeline for experience, and a contact form. Deployed on Vercel with static prerendering for optimal performance.',
		technologies: ['SvelteKit', 'Svelte 5', 'Tailwind CSS', 'TypeScript', 'Vercel'],
		image: '',
		github: 'https://github.com/username/portfolio',
		liveDemo: 'https://yourname.vercel.app',
		category: 'Web App',
		featured: true,
		date: '2025-01'
	},
	{
		id: 4,
		title: 'School Enrollment System',
		description:
			'PHP-based school enrollment management system with student records, subject enrollment, grade tracking, and an admin dashboard.',
		longDescription:
			'Traditional web application for educational institutions covering student registration, curriculum management, grade encoding and viewing, and automated report card generation. Built with PHP, MySQL, and Bootstrap with role-based access control for students, faculty, and administrators.',
		technologies: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'FPDF'],
		image: '',
		github: 'https://github.com/username/enrollment-system',
		liveDemo: '',
		category: 'System',
		featured: false,
		date: '2024-06'
	},
	{
		id: 5,
		title: 'Inventory Management System',
		description:
			'Node.js REST API backend for inventory management with JWT authentication, product CRUD, stock alerts, and automated PDF reports.',
		longDescription:
			'RESTful API service for inventory control featuring JWT-secured endpoints, comprehensive product/category CRUD, low-stock threshold alerts, supplier management, and on-demand PDF report generation using PDFKit. Designed as a headless backend consumable by any frontend.',
		technologies: ['Node.js', 'Express', 'MySQL', 'JWT', 'Multer', 'PDFKit'],
		image: '',
		github: 'https://github.com/username/inventory-api',
		liveDemo: '',
		category: 'Backend',
		featured: false,
		date: '2024-08'
	},
	{
		id: 6,
		title: 'IT Learning Management System',
		description:
			'LMS for IT courses featuring video lectures, auto-graded quizzes, progress tracking, and PDF certificate generation upon completion.',
		longDescription:
			'Lightweight LMS tailored for IT instruction. Students stream video lessons, take multiple-choice quizzes with instant feedback, track their progress across modules, and receive auto-generated PDF certificates on course completion. Built with PHP, MySQL, and vanilla JavaScript.',
		technologies: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'FPDF'],
		image: '',
		github: 'https://github.com/username/it-lms',
		liveDemo: '',
		category: 'Education',
		featured: false,
		date: '2024-03'
	},
	{
		id: 7,
		title: 'Event Ticketing System',
		description:
			'Web-based event ticketing platform with QR code ticket generation, mobile scanner check-in, and real-time attendance tracking.',
		longDescription:
			'End-to-end event management platform. Organizers create events and set ticket quotas; attendees purchase tickets and receive QR codes via email. On event day, staff scan QR codes with a mobile-optimized scanner for instant check-in. Includes a live attendance dashboard showing entry counts in real time.',
		technologies: ['SvelteKit', 'Node.js', 'MySQL', 'QR Code', 'Tailwind CSS'],
		image: '',
		github: 'https://github.com/username/event-ticketing',
		liveDemo: '',
		category: 'Web App',
		featured: false,
		date: '2024-09'
	},
	{
		id: 8,
		title: 'Multimedia Instructional Materials',
		description:
			'Professional multimedia learning content — video tutorials, animated explainers, and audio-enhanced presentations for IT subjects.',
		longDescription:
			'A library of multimedia instructional materials created for IT education. Includes step-by-step screencast tutorials edited in Adobe Premiere Pro, motion-graphic explainer videos, Photoshop-designed infographics, and Audacity-enhanced narrations. Designed for both synchronous classroom use and asynchronous online delivery.',
		technologies: ['Adobe Premiere Pro', 'Adobe Photoshop', 'Audacity', 'Canva', 'PowerPoint'],
		image: '',
		github: '',
		liveDemo: '',
		category: 'Multimedia',
		featured: false,
		date: '2023-11'
	}
];

export const projectCategories = [
	'All',
	'Web App',
	'AI / Web App',
	'System',
	'Education',
	'Multimedia',
	'Backend'
];
