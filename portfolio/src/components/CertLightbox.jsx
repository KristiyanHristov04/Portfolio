import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Close } from './Icons.jsx';
import { snapToPixels } from '../pixelSnap.js';
import './CertLightbox.css';

// Pre-scaled widths available in /images/certs (780 = original resolution).
const WIDTHS = [300, 340, 360, 400, 420, 480, 560, 640, 720, 780];
const heightFor = (w) => Math.round((1122 * w) / 780);

/**
 * Pick the largest pre-scaled file that fits the viewport and display it so that one image
 * pixel = one screen pixel (CSS size = file size / devicePixelRatio). On 2x+ screens the 780px
 * original is shown at its CSS size instead, since a slight upscale is invisible there.
 */
function pickSize() {
    const dpr = window.devicePixelRatio || 1;
    const mobile = window.innerWidth <= 640;
    const maxW = window.innerWidth - (mobile ? 24 : 160);
    const maxH = window.innerHeight - (mobile ? 200 : 170);
    if (dpr >= 2) {
        const fit = [...WIDTHS].reverse().find((w) => w <= maxW && heightFor(w) <= maxH) ?? WIDTHS[0];
        return { file: 780, w: fit, h: heightFor(fit) };
    }
    const fit = [...WIDTHS].reverse().find((f) => f / dpr <= maxW && heightFor(f) / dpr <= maxH) ?? WIDTHS[0];
    return { file: fit, w: fit / dpr, h: heightFor(fit) / dpr };
}

/**
 * Full-resolution certificate viewer built on the native <dialog> element
 * (focus trapping, Esc to close and a backdrop come for free).
 */
export default function CertLightbox({ certificates, index, onClose, onChange }) {
    const ref = useRef(null);
    const innerRef = useRef(null);
    const imgRef = useRef(null);
    const open = index !== null;
    const cert = open ? certificates[index] : null;
    const [size, setSize] = useState(pickSize);

    const snap = useCallback(() => snapToPixels(innerRef.current, imgRef.current), []);

    useEffect(() => {
        if (!open) return undefined;
        const onResize = () => setSize(pickSize());
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [open]);

    // Re-snap whenever the image or its size changes.
    useLayoutEffect(() => {
        if (open) snap();
    }, [open, index, size, snap]);

    useEffect(() => {
        const dialog = ref.current;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    useEffect(() => {
        if (!open) return undefined;
        const onKey = (e) => {
            if (e.key === 'ArrowRight') onChange((index + 1) % certificates.length);
            if (e.key === 'ArrowLeft') onChange((index - 1 + certificates.length) % certificates.length);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, index, certificates.length, onChange]);

    // Clicking the dimmed backdrop (the dialog element itself) closes it.
    const onBackdrop = (e) => {
        if (e.target === ref.current) onClose();
    };

    return (
        <dialog ref={ref} className="lightbox" onClose={onClose} onClick={onBackdrop}
            aria-labelledby="lightbox-title">
            {cert && (
                <div className="lightbox-inner" ref={innerRef} onAnimationEnd={snap}>
                    <div className="lightbox-bar">
                        <p id="lightbox-title" className="lightbox-title">{cert.title}</p>
                        <span className="lightbox-count mono">{index + 1} / {certificates.length}</span>
                        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close" autoFocus>
                            <Close />
                        </button>
                    </div>

                    <div className="lightbox-stage">
                        <button type="button" className="icon-btn lightbox-nav prev" aria-label="Previous certificate"
                            onClick={() => onChange((index - 1 + certificates.length) % certificates.length)}>
                            <ChevronLeft />
                        </button>
                        <img key={cert.slug} ref={imgRef} className="lightbox-img"
                            src={`/images/certs/${cert.slug}-${size.file}.webp`}
                            width={Math.round(size.w)} height={Math.round(size.h)}
                            style={{ width: size.w, height: size.h }} onLoad={snap}
                            alt={`${cert.title} certificate from SoftUni`} draggable="false" />
                        <button type="button" className="icon-btn lightbox-nav next" aria-label="Next certificate"
                            onClick={() => onChange((index + 1) % certificates.length)}>
                            <ChevronRight />
                        </button>
                    </div>

                    <a href={cert.url} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm lightbox-verify">
                        Verify on SoftUni <ArrowUpRight width={16} height={16} />
                        <span className="sr-only"> (opens in new tab)</span>
                    </a>
                </div>
            )}
        </dialog>
    );
}
