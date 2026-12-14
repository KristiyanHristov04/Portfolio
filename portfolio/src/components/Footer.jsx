import { profile } from '../data.js';
import { ArrowUp, GitHub, LinkedIn } from './Icons.jsx';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-inner">
                <p className="small muted">
                    © {new Date().getFullYear()} Kristiyan Krasimirov Hristov. All rights reserved.
                </p>
                <div className="footer-actions">
                    <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                        <GitHub />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                        <LinkedIn />
                    </a>
                    <a href="#home" className="icon-btn" aria-label="Back to top"><ArrowUp /></a>
                </div>
            </div>
        </footer>
    );
}
