import { useCallback, useEffect, useState } from 'react';

/** Light/dark theme stored on <html data-theme>, persisted in localStorage. */
export function useTheme() {
    const [theme, setTheme] = useState(
        () => document.documentElement.dataset.theme || 'dark'
    );

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        try { localStorage.setItem('theme', theme); } catch { /* storage unavailable */ }
    }, [theme]);

    const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
    return [theme, toggle];
}

/**
 * Reveal-on-scroll: adds `.is-visible` to every `[data-reveal]` element when it
 * enters the viewport. Elements are shown immediately under reduced motion.
 */
export function useReveal(deps = []) {
    useEffect(() => {
        const els = document.querySelectorAll('[data-reveal]:not(.is-visible)');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduced || !('IntersectionObserver' in window)) {
            els.forEach((el) => el.classList.add('is-visible'));
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
}

/** Returns the id of the section currently in view, for nav highlighting. */
export function useActiveSection(ids) {
    const [active, setActive] = useState(ids[0]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: '-45% 0px -50% 0px' }
        );
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return active;
}

/**
 * Handles in-page links (href="#section") in JS instead of letting the browser navigate.
 * Any navigation, including a fragment jump or a history.pushState/replaceState URL update,
 * makes Chrome briefly reset a custom cursor to the system arrow. So we only scroll and leave
 * the URL alone (deep links like /#projects still work when the page is opened).
 */
export function useInPageLinks() {
    useEffect(() => {
        const onClick = (e) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const link = e.target.closest('a[href^="#"]');
            if (!link) return;
            const id = decodeURIComponent(link.getAttribute('href').slice(1));
            const target = id ? document.getElementById(id) : null;
            if (!target) return;

            e.preventDefault();
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });

            // Keep keyboard/screen-reader focus in step with the scroll, like a real jump.
            if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        };
        document.addEventListener('click', onClick);

        // Deep links (/#projects): the browser jumps before fonts/images settle the layout,
        // so jump again once everything has loaded.
        const jumpToHash = () => {
            const id = decodeURIComponent(window.location.hash.slice(1));
            const target = id && document.getElementById(id);
            if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });
        };
        const onLoad = () => document.fonts?.ready.then(jumpToHash) ?? jumpToHash();
        if (window.location.hash) {
            if (document.readyState === 'complete') onLoad();
            else window.addEventListener('load', onLoad, { once: true });
        }

        return () => {
            document.removeEventListener('click', onClick);
            window.removeEventListener('load', onLoad);
        };
    }, []);
}
