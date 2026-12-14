import { stackGroups } from '../data.js';
import { Graduation } from './Icons.jsx';
import './About.css';

export default function About() {
    return (
        <section id="about" className="section container" aria-labelledby="about-title">
            <header className="section-head" data-reveal>
                <p className="eyebrow">01 - About</p>
                <h2 id="about-title" className="section-title">Education &amp; Tech Stack</h2>
            </header>

            <div className="bento about-grid">
                <article className="tile edu" data-reveal>
                    <span className="tile-icon" aria-hidden="true"><Graduation /></span>
                    <div>
                        <p className="eyebrow">Software University</p>
                        <h3 className="edu-title">C# Full&#8209;Stack Developer</h3>
                    </div>
                    <p className="muted">
                        An intense software engineering program where I acquired invaluable skills for
                        building modern web applications - from relational databases and ASP.NET Core
                        to React, containers and the cloud.
                    </p>
                </article>

                <article className="stack" data-reveal style={{ '--d': '80ms' }} aria-label="Tech stack">
                    <div className="stack-groups">
                        {stackGroups.map((g) => (
                            <div key={g.label} className="stack-group">
                                <p className="stack-label mono">{g.label}</p>
                                <ul className="tech-grid">
                                    {g.items.map(({ name, Icon, color, dark, filled }) => (
                                        <li key={name} className="tech" style={{ '--c': color, '--c-dark': dark || color }}>
                                            <span className={`tech-icon${filled ? ' is-filled' : ''}`} aria-hidden="true"><Icon /></span>
                                            <span className="tech-name">{name}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </article>

            </div>
        </section>
    );
}
