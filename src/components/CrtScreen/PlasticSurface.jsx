import { useId } from 'react';

/**
 * The fine molded texture on CrtScreen's plastic frames, plus yellowing and grime on the white one. Only used by CrtScreen.
 * It covers the whole window, and the screen hides the middle.
 *
 * @param {object} props
 * @param {string} [props.className]
 * @param {'white' | 'black'} props.variant Color of the plastic
 */
const PlasticSurface = ({ className, variant }) => {
  // Unique ids, so two frames on a page don't share definitions
  const id = useId();

  const isWhite = variant === 'white';

  return (
    <svg className={className} aria-hidden="true">
      <defs>
        {/* Fine bumps, like molded plastic: dark specks on white, light specks on black */}
        <filter id={`${id}-texture`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" />
          <feColorMatrix
            values={
              isWhite
                ? '0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.1  0.5 0 0 0 -0.2'
                : '0 0 0 0 0.8  0 0 0 0 0.82  0 0 0 0 0.86  0.3 0 0 0 -0.11'
            }
          />
        </filter>
        {/* Uneven yellowing from age, with patches of brown grime */}
        <filter id={`${id}-stains`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.003" numOctaves="2" seed="27" />
          <feColorMatrix
            result="yellowing"
            values="0 0 0 0 0.74  0 0 0 0 0.55  0 0 0 0 0.18  0 0.9 0 0 -0.34"
          />
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="5" />
          <feColorMatrix
            result="grime"
            values="0 0 0 0 0.26  0 0 0 0 0.2  0 0 0 0 0.12  0 0 0.8 0 -0.42"
          />
          <feMerge>
            <feMergeNode in="yellowing" />
            <feMergeNode in="grime" />
          </feMerge>
        </filter>
      </defs>
      {isWhite && <rect width="100%" height="100%" filter={`url(#${id}-stains)`} />}
      <rect width="100%" height="100%" filter={`url(#${id}-texture)`} />
    </svg>
  );
};

export default PlasticSurface;
