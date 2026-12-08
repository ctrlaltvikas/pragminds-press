import { animate } from 'framer-motion';

export function scrollToSection(href: string, offset = 80) {
  if (!href.startsWith('#')) return;
  const id = href.slice(1);
  const target = id ? document.getElementById(id) : null;
  const targetY = target
    ? Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset)
    : 0;

  animate(window.scrollY, targetY, {
    duration: 1.25,
    ease: [0.22, 1, 0.36, 1],
    onUpdate: (latest) => window.scrollTo(0, latest),
  });
}
