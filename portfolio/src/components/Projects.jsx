import { useMemo, useState } from 'react';
import { projects } from '../data.js';
import { useReveal } from '../hooks.js';
import { ArrowUpRight, GitHub } from './Icons.jsx';
import './Projects.css';

const filters = ['All', '.NET', 'Frontend', 'Other'];

function ProjectCard({ project, index }) {
    const { name, description, tags, code, live, image, imagePosition, imageFit, imageBg, featured } = project;
    return (
        <article className={`project tile${featured ? ' is-featured' : ''}`} data-reveal
            style={{ '--d': `${(index % 3) * 70}ms` }}>
            <div className="project-media" style={imageBg ? { background: imageBg } : undefined}>
                <img src={image} alt={`Screenshot of ${name}`} loading="lazy" width="1440" height="900"
                    style={{
                        ...(imagePosition && { objectPosition: imagePosition }),
                        ...(imageFit && { objectFit: imageFit }),
                    }} />
            </div>
            <div className="project-body">
                <div className="project-top">
                    <h3 className="project-title">{name}</h3>
                    {live && <span className="live-badge"><span className="status-dot" aria-hidden="true" />Live</span>}
                </div>
                <p className="muted project-desc">{description}</p>
                <ul className="chips chips-sm" aria-label="Technologies">
                    {tags.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
                <div className="project-links">
                    {live && (
                        <a href={live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                            Open app <ArrowUpRight width={16} height={16} />
                            <span className="sr-only"> ({name}, opens in new tab)</span>
                        </a>
                    )}
                    {code && (
                        <a href={code} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                            <GitHub width={16} height={16} /> View code
                            <span className="sr-only"> ({name}, opens in new tab)</span>
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

export default function Projects() {
    const [filter, setFilter] = useState('All');
    const visible = useMemo(
        () => (filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))),
        [filter]
    );

    useReveal([filter]);

    return (
        <section id="projects" className="section container" aria-labelledby="projects-title">
            <header className="section-head section-head-row" data-reveal>
                <div>
                    <p className="eyebrow">02 - Work</p>
                    <h2 id="projects-title" className="section-title">Selected projects</h2>
                </div>
                <div className="filters" role="group" aria-label="Filter projects">
                    {filters.map((f) => (
                        <button key={f} type="button" className={`filter${filter === f ? ' is-active' : ''}`}
                            aria-pressed={filter === f} onClick={() => setFilter(f)}>
                            {f}
                        </button>
                    ))}
                </div>
            </header>

            <div className={`project-grid${filter === 'All' ? ' show-featured' : ''}`}>
                {visible.map((p, i) => <ProjectCard key={p.name} project={p} index={i} />)}
            </div>
        </section>
    );
}
