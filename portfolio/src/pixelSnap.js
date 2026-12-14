/**
 * Images with fine text look soft when they land between screen pixels (e.g. x = 893.36),
 * because the browser has to blend neighbouring pixels. These helpers nudge an element by
 * the sub-pixel remainder so the image sits exactly on the device pixel grid.
 */

/** Parse the computed `translate` property ("none" | "0px -11.9px"). */
function currentTranslate(el) {
    const t = getComputedStyle(el).translate;
    if (!t || t === 'none') return [0, 0];
    const [x = 0, y = 0] = t.split(' ').map(parseFloat);
    return [x, y];
}

/**
 * Measure `target` and write the correction into CSS variables on `holder`
 * (which must apply them, e.g. `left: var(--snap-x)`).
 */
export function snapToPixels(holder, target) {
    if (!holder || !target) return;
    holder.style.setProperty('--snap-x', '0px');
    holder.style.setProperty('--snap-y', '0px');

    const dpr = window.devicePixelRatio || 1;
    const rect = target.getBoundingClientRect();
    const [tx, ty] = currentTranslate(holder);
    // Align the image content itself (inside any border), not its border box.
    const x = rect.left + target.clientLeft - tx;
    // Fixed/top-layer elements (the lightbox) don't move with page scroll.
    const fixed = holder.closest('dialog') !== null;
    const y = rect.top + target.clientTop - ty + (fixed ? 0 : window.scrollY % 1);

    const dx = Math.round(x * dpr) / dpr - x;
    const dy = Math.round(y * dpr) / dpr - y;
    holder.style.setProperty('--snap-x', `${dx.toFixed(4)}px`);
    holder.style.setProperty('--snap-y', `${dy.toFixed(4)}px`);
}
