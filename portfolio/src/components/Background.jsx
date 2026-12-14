import './Background.css';

/*
 * Meteors: each starts at (top, left) in % of the viewport and streaks down-left.
 * `dur` = full cycle in seconds (the streak itself only lasts the first ~third of it),
 * `delay` staggers them so one appears every couple of seconds, `len` = tail length (px).
 */
const meteors = [
    { top: -4, left: 62, dur: 9, delay: 0, len: 140 },
    { top: 6, left: 92, dur: 11, delay: 2.2, len: 110 },
    { top: -8, left: 38, dur: 10, delay: 4.6, len: 160 },
    { top: 18, left: 104, dur: 12, delay: 6.1, len: 120 },
    { top: 2, left: 78, dur: 13, delay: 8.3, len: 180 },
    { top: 30, left: 98, dur: 10.5, delay: 3.4, len: 100 },
    { top: -6, left: 20, dur: 14, delay: 10.2, len: 130 },
];

/* Twinkling sparkles: position (% of viewport), size (px), timing (s). */
const sparkles = [
    [8, 18, 10, 4.5, 0], [3, 72, 7, 6, 1.2], [24, 30, 9, 5.2, 2.6], [31, 84, 7, 6.5, 0.6],
    [39, 12, 9, 5.8, 3.4], [46, 72, 11, 4.8, 1.9], [53, 40, 7, 6.2, 4.1], [61, 90, 9, 5.5, 2.2],
    [68, 20, 11, 4.9, 0.3], [74, 58, 7, 6.8, 3.0], [81, 8, 9, 5.1, 1.5], [86, 76, 12, 5.9, 4.6],
    [92, 36, 7, 4.6, 2.9], [5, 54, 8, 6.4, 3.8], [58, 6, 8, 5.4, 5.0], [96, 64, 9, 6.1, 0.9],
];

/**
 * Ambient page background: a slow "aurora" of drifting indigo light, a faint star field
 * with shooting stars and twinkling sparkles, the site grid (fading out toward the edges) and a faint
 * film grain. Pure CSS/SVG and cheap to run. Holds still under prefers-reduced-motion.
 */
export default function Background() {
    return (
        <div className="ambient" aria-hidden="true">
            <div className="aurora">
                <span className="aurora-blob a1" />
                <span className="aurora-blob a2" />
                <span className="aurora-blob a3" />
                <span className="aurora-blob a4" />
            </div>
            <div className="ambient-grid" />

            <div className="stardust" />

            <div className="meteors">
                {meteors.map((m, i) => (
                    <span key={i} className="meteor" style={{
                        top: `${m.top}%`, left: `${m.left}%`, '--len': `${m.len}px`,
                        '--dur': `${m.dur}s`, '--delay': `${m.delay}s`,
                    }} />
                ))}
            </div>

            <div className="sparkles">
                {sparkles.map(([x, y, size, dur, delay], i) => (
                    <span key={i} className="sparkle" style={{
                        left: `${x}%`, top: `${y}%`, '--size': `${size}px`,
                        '--dur': `${dur}s`, '--delay': `${delay}s`,
                    }} />
                ))}
            </div>

            <div className="ambient-grain" />
        </div>
    );
}
