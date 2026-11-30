import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function canMotion() {
	return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function playOverlayIntro() {
	const card = document.querySelector<HTMLElement>('.overlay-card');
	const overlay = document.querySelector('[data-overlay]');
	if (!card || !overlay) return;

	if (!canMotion()) {
		overlay.classList.add('is-ready');
		return;
	}

	const curtains = overlay.querySelector<HTMLElement>('.curtains');
	const seam = overlay.querySelector<HTMLElement>('.curtain-seam');
	const floor = overlay.querySelector<HTMLElement>('.runway-floor');

	/* Estado inicial antes de is-ready: escena negra → print enciende → card */
	if (curtains) {
		gsap.set(curtains, {
			opacity: 0,
			scale: 1.07,
			filter: 'brightness(0.18) saturate(0.65)',
		});
	}
	if (seam) gsap.set(seam, { opacity: 0 });
	if (floor) gsap.set(floor, { opacity: 0 });
	gsap.set('.runway-spot', { opacity: 0, scale: 0.72 });
	/* Card siempre opaca al aparecer: el fade de opacity dejaba el print
	   atravesando las letras. Solo animamos posición/escala. */
	gsap.set(card, { y: 22, scale: 0.97 });
	overlay.classList.add('is-ready');

	const tl = gsap.timeline({
		defaults: { ease: 'power3.out' },
		onComplete: () => {
			if (curtains) gsap.set(curtains, { clearProps: 'opacity,transform,filter' });
			if (seam) gsap.set(seam, { clearProps: 'opacity' });
			if (floor) gsap.set(floor, { clearProps: 'opacity' });
			gsap.set(card, { clearProps: 'transform' });
		},
	});

	tl.to(
		curtains,
		{
			opacity: 1,
			scale: 1,
			filter: 'brightness(1) saturate(1)',
			duration: 1.35,
			ease: 'power2.out',
		},
		0,
	)
		.to('.runway-spot', { opacity: 0.9, scale: 1, duration: 1.45, ease: 'power2.out' }, 0.15)
		.to(floor, { opacity: 1, duration: 1.1 }, 0.2)
		.to(seam, { opacity: 0.85, duration: 0.9, ease: 'power2.inOut' }, 0.45)
		.fromTo(
			card,
			{ y: 22, scale: 0.97 },
			{ y: 0, scale: 1, duration: 0.75, ease: 'power3.out' },
			0.7,
		);
}

export function playPageMotion() {
	if (!canMotion()) return;

	const photo = document.querySelector('.hero-photo');
	if (photo) {
		gsap.fromTo(
			photo,
			{ scale: 1.12 },
			{ scale: 1, duration: 6.8, ease: 'power1.out' },
		);
		gsap.to(photo, {
			yPercent: 8,
			ease: 'none',
			scrollTrigger: {
				trigger: '.hero',
				start: 'top top',
				end: 'bottom top',
				scrub: true,
			},
		});
	}

	const heroBits = document.querySelectorAll('.hero-reveal');
	if (heroBits.length) {
		gsap.fromTo(
			heroBits,
			{ y: 28, opacity: 0 },
			{
				y: 0,
				opacity: 1,
				duration: 0.95,
				stagger: 0.1,
				ease: 'power3.out',
				delay: 0.08,
			},
		);
	}

	gsap.fromTo(
		'.mute, .audio-hint',
		{ opacity: 0, scale: 0.86 },
		{
			opacity: 1,
			scale: 1,
			duration: 0.5,
			delay: 0.35,
			stagger: 0.08,
			ease: 'power2.out',
		},
	);

	gsap.utils.toArray<HTMLElement>('.section').forEach((section) => {
		const items = section.querySelectorAll(
			'.section-title, .lede, .story-card, .timeline-item, .place-card, .dress-card, .gift-box, .practical-card, .rsvp-card, .gallery-track, .dots',
		);
		if (!items.length) return;
		gsap.from(items, {
			y: 28,
			opacity: 0,
			duration: 0.8,
			stagger: 0.07,
			ease: 'power3.out',
			scrollTrigger: {
				trigger: section,
				start: 'top 84%',
				once: true,
			},
		});
	});

	gsap.from('.footer .hashtag, .footer .closing, .footer .brand', {
		y: 18,
		opacity: 0,
		duration: 0.85,
		stagger: 0.1,
		ease: 'power3.out',
		scrollTrigger: {
			trigger: '.footer',
			start: 'top 88%',
			once: true,
		},
	});

	gsap.utils.toArray<SVGPathElement>('.divider svg path').forEach((path) => {
		const length = path.getTotalLength();
		path.style.strokeDasharray = String(length);
		path.style.strokeDashoffset = String(length);
		gsap.to(path, {
			strokeDashoffset: 0,
			duration: 1.15,
			ease: 'power1.inOut',
			scrollTrigger: {
				trigger: path.closest('.divider') ?? path,
				start: 'top 90%',
				once: true,
			},
		});
	});

	gsap.utils.toArray<SVGCircleElement>('.divider svg circle').forEach((dot) => {
		gsap.from(dot, {
			scale: 0,
			transformOrigin: 'center',
			duration: 0.4,
			ease: 'back.out(1.6)',
			scrollTrigger: {
				trigger: dot.closest('.divider') ?? dot,
				start: 'top 90%',
				once: true,
			},
		});
	});

	ScrollTrigger.refresh();
}

export function playOverlayExit(overlay: HTMLElement, onReveal: () => void) {
	const finish = () => {
		overlay.classList.add('is-gone');
		overlay.setAttribute('aria-hidden', 'true');
		overlay.inert = true;
	};

	if (!canMotion()) {
		finish();
		onReveal();
		return;
	}

	let revealed = false;
	const revealOnce = () => {
		if (revealed) return;
		revealed = true;
		onReveal();
	};

	const card = overlay.querySelector<HTMLElement>('.overlay-card');
	const left = overlay.querySelector<HTMLElement>('.curtain-left');
	const right = overlay.querySelector<HTMLElement>('.curtain-right');
	const seam = overlay.querySelector<HTMLElement>('.curtain-seam');
	const spot = overlay.querySelector<HTMLElement>('.runway-spot');

	/* Sin pelear con CSS: GSAP mueve las mitades (el transform inline del intro
	   bloqueaba el translateX del stylesheet). */
	overlay.classList.add('is-opening');
	gsap.set(overlay, { backgroundColor: 'transparent' });

	const tl = gsap.timeline({
		onComplete: finish,
	});

	if (card) {
		tl.to(
			card,
			{ opacity: 0, scale: 0.92, y: -8, duration: 0.35, ease: 'power2.in' },
			0,
		);
	}
	if (seam) {
		tl.to(seam, { opacity: 0, duration: 0.25, ease: 'power1.out' }, 0.05);
	}
	if (spot) {
		tl.to(
			spot,
			{ opacity: 0.25, scale: 1.2, duration: 1.1, ease: 'power2.out' },
			0.1,
		);
	}
	if (left) {
		tl.to(
			left,
			{ xPercent: -105, duration: 1.35, ease: 'power3.inOut' },
			0.12,
		);
	}
	if (right) {
		tl.to(
			right,
			{ xPercent: 105, duration: 1.35, ease: 'power3.inOut' },
			0.12,
		);
	}

	tl.to(
		overlay,
		{ opacity: 0, duration: 0.35, ease: 'power1.out' },
		1.05,
	);

	window.setTimeout(revealOnce, 420);
}

export function playPaneMotion(pane: HTMLElement) {
	if (!canMotion()) return;
	gsap.fromTo(
		pane,
		{ y: 14, opacity: 0 },
		{ y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' },
	);
}

export function playThanksMotion(root: HTMLElement) {
	if (!canMotion()) return;
	gsap.from(root.children, {
		y: 16,
		opacity: 0,
		duration: 0.65,
		stagger: 0.1,
		ease: 'power3.out',
	});
}

export function pulseCopied(button: HTMLElement) {
	if (!canMotion()) return;
	gsap.fromTo(
		button,
		{ scale: 1 },
		{ scale: 1.05, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' },
	);
}
