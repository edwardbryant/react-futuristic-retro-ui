import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { getScratches } from './metalMarks';

/**
 * The grain, stains and scratches on CrtScreen's metal border. Only used by CrtScreen.
 * It covers the whole window, and the screen hides the middle.
 *
 * @param {object} props
 * @param {string} [props.className]
 * @param {number} props.outerFrameWidth Width of the metal border in pixels, before it narrows for small windows
 */
const MetalSurface = ({ className, outerFrameWidth }) => {
  const svgRef = useRef(null);
  const [{ width, height }, setSize] = useState({ width: 0, height: 0 });
  // Unique ids, so two frames on a page don't share definitions
  const id = useId();

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(svgRef.current);
    return () => observer.disconnect();
  }, []);

  const scratches = useMemo(
    () => getScratches(width, height, outerFrameWidth),
    [width, height, outerFrameWidth],
  );

  return (
    <svg ref={svgRef} className={className} aria-hidden="true">
      {width > 0 && height > 0 && (
        <>
          <defs>
            {/* Fine horizontal lines, like brushed steel */}
            <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.002 0.7" numOctaves="2" seed="3" />
              <feColorMatrix values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 0.22" />
            </filter>
            {/* Blue heat tint, brown rust and dark grime */}
            <filter id={`${id}-stains`} x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="3" seed="27" />
              <feColorMatrix
                result="heat"
                values="0 0 0 0 0.28  0 0 0 0 0.32  0 0 0 0 0.5  0 1.6 0 0 -0.86"
              />
              <feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="4" seed="11" />
              <feColorMatrix
                result="rust"
                values="0 0 0 0 0.45  0 0 0 0 0.26  0 0 0 0 0.1  1.5 0 0 0 -0.8"
              />
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="5" />
              <feColorMatrix
                result="grime"
                values="0 0 0 0 0.08  0 0 0 0 0.07  0 0 0 0 0.06  0 0 1.2 0 -0.62"
              />
              <feMerge>
                <feMergeNode in="heat" />
                <feMergeNode in="rust" />
                <feMergeNode in="grime" />
              </feMerge>
            </filter>
          </defs>

          <rect width={width} height={height} filter={`url(#${id}-grain)`} />
          <rect width={width} height={height} filter={`url(#${id}-stains)`} />

          {/* Each scratch is a dark groove with a light edge just below it */}
          <g fill="none" strokeLinecap="round">
            {scratches.map(({ path, strokeWidth, opacity }, index) => (
              <g key={index} strokeOpacity={opacity}>
                <path d={path} stroke="#141618" strokeWidth={strokeWidth} />
                <path
                  d={path}
                  stroke="#f0f4f8"
                  strokeWidth={strokeWidth * 0.7}
                  transform="translate(0.6 0.7)"
                />
              </g>
            ))}
          </g>
        </>
      )}
    </svg>
  );
};

export default MetalSurface;
