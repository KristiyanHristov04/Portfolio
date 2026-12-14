import { useEffect, useRef, useState } from 'react';
import Typed from 'typed.js';
import { certificates, profile, typedStrings } from '../data.js';
import { ArrowRight, GitHub, Graduation, LinkedIn, MapPin } from './Icons.jsx';
import CertLightbox from './CertLightbox.jsx';
import { snapToPixels } from '../pixelSnap.js';
import './Hero.css';

// Visual order of the fan: left, centre (front), right.
const fanOrder = ['left', 'center', 'right'];

export default function Hero() {
    const typedRef = useRef(null);
    const [viewing, setViewing] = useState(null); // index of the certificate open in the lightbox
    const fanRef = useRef(null);
    const openedWithMouse = useRef(false);

    // The browser returns focus to the clicked card when the lightbox closes, which would keep
    // that card highlighted. If it was opened with the mouse, drop that focus so the diploma
    // is the highlighted card again; keyboard users keep their place.
    const closeLightbox = () => {
        setViewing(null);
        if (openedWithMouse.current) {
            requestAnimationFrame(() => {
                if (fanRef.current?.contains(document.activeElement)) document.activeElement.blur();
            });
        }
    };


    // Snap the fan's resting position onto whole screen pixels so the certificate text stays sharp.
    useEffect(() => {
        const fan = fanRef.current;
        const snap = () => snapToPixels(fan, fan.querySelector('.fan-center img'));

        // Wait for the entrance animations and fonts, then snap.
        Promise.all([
            document.fonts?.ready,
            ...fan.getAnimations({ subtree: true })
                .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
                .map((a) => a.finished),
        ]).then(snap).catch(() => {});

        window.addEventListener('resize', snap);
        return () => window.removeEventListener('resize', snap);
    }, []);

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            typedRef.current.textContent = '.NET & React';
            return undefined;
        }
        const typed = new Typed(typedRef.current, {
            strings: typedStrings,
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 1400,
            loop: true,
        });
        return () => typed.destroy();
    }, []);

    return (
        <section id="home" className="hero container" aria-labelledby="hero-title">
            <div className="hero-glow" aria-hidden="true" />

            <div className="hero-intro">
                <p className="hero-hello" data-reveal>
                    <span className="wave-line" aria-hidden="true" />Hello there
                </p>
                <h1 id="hero-title" className="hero-title" data-reveal style={{ '--d': '60ms' }}>
                    Hi, I&apos;m <span className="text-gradient">Kris</span>.
                </h1>
                <p className="hero-lead" data-reveal style={{ '--d': '120ms' }}>
                    I am a <strong className="text-gradient">{profile.role}</strong> from{' '}
                    <span className="nowrap"><MapPin width={18} height={18} className="inline-icon" /> {profile.location}</span>,
                    building modern, scalable web applications with clean architecture and thoughtful user experiences.
                </p>

                <div className="stack-card" data-reveal style={{ '--d': '180ms' }}>
                    <p className="eyebrow">Tech stack</p>
                    <p className="stack-typed">
                        <span className="text-gradient" ref={typedRef} />
                    </p>
                </div>

                <div className="hero-ctas" data-reveal style={{ '--d': '240ms' }}>
                    <a href="#projects" className="btn btn-primary">
                        View projects <ArrowRight />
                    </a>
                    <a href="#contact" className="btn btn-ghost">
                        Get in touch
                    </a>
                    <span className="cta-divider" aria-hidden="true" />
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn (opens in new tab)">
                        <LinkedIn />
                    </a>
                    <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub (opens in new tab)">
                        <GitHub />
                    </a>
                </div>
            </div>

            <div className="hero-certs" aria-label="Certificates">
                <ul className="cert-fan" ref={fanRef}>
                    {certificates.map((c, i) => (
                        <li key={c.title} className={`fan-card fan-${fanOrder[i]}`}>
                            <button type="button" onClick={(e) => { openedWithMouse.current = e.detail > 0; setViewing(i); }} title={`View ${c.title} certificate`}>
                                <img
                                    src={`/images/certs/${c.slug}-240.webp`}
                                    srcSet={[150, 210, 240, 300, 360, 420, 480, 640, 720]
                                        .map((w) => `/images/certs/${c.slug}-${w}.webp ${w}w`).join(', ')}
                                    sizes="(max-width: 380px) 124px, (max-width: 520px) 150px, (max-width: 1024px) 210px, 240px"
                                    alt={`${c.title} certificate from SoftUni`}
                                    width="240" height="345" decoding="async" draggable="false" />
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="tile uni-card" data-reveal style={{ '--d': '300ms' }}>
                    <span className="tile-icon" aria-hidden="true"><Graduation /></span>
                    <div>
                        <p className="uni-name">Software University</p>
                        <p className="muted small">C# Full-Stack Developer · click a certificate to view it</p>
                    </div>
                </div>
            </div>

            <CertLightbox certificates={certificates} index={viewing}
                onClose={closeLightbox} onChange={setViewing} />
        </section>
    );
}
