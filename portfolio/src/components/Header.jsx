import { useEffect, useState } from 'react';
import { useActiveSection, useTheme } from '../hooks.js';
import { Close, Code, Menu, Moon, Sun } from './Icons.jsx';
import './Header.css';

const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
];

export default function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [theme, toggleTheme] = useTheme();
    const active = useActiveSection(links.map((l) => l.id));

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!open) return undefined;
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    const isDark = theme === 'dark';

    return (
        <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
            <nav className="nav container" aria-label="Main">
                <a href="#home" className="brand" aria-label="Kristiyan Hristov, back to top">
                    <span className="brand-mark" aria-hidden="true"><Code width={26} height={26} strokeWidth={2.25} /></span>
                    <span className="brand-name">Kristiyan Hristov</span>
                </a>

                <ul className="nav-links">
                    {links.map((l) => (
                        <li key={l.id}>
                            <a href={`#${l.id}`} className={active === l.id ? 'is-active' : undefined}
                                aria-current={active === l.id ? 'true' : undefined}>
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="nav-actions">
                    <button type="button" className="icon-btn" onClick={toggleTheme}
                        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
                        {isDark ? <Sun /> : <Moon />}
                    </button>
                    <a href="#contact" className="btn btn-primary btn-sm nav-cta">Let&apos;s talk</a>
                    <button type="button" className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)}
                        aria-expanded={open} aria-controls="mobile-menu"
                        aria-label={open ? 'Close menu' : 'Open menu'}>
                        {open ? <Close /> : <Menu />}
                    </button>
                </div>
            </nav>

            <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} hidden={!open}>
                <ul className="container">
                    {links.map((l) => (
                        <li key={l.id}>
                            <a href={`#${l.id}`} onClick={() => setOpen(false)}
                                className={active === l.id ? 'is-active' : undefined}>
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </header>
    );
}
