import type { HTMLAttributes } from 'react';
import styles from './Badge.module.css';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Colour scheme of the badge */
  tone?: 'info' | 'success' | 'warning';
}

export function Badge({ tone = 'info', className, ...rest }: BadgeProps) {
  const classes = [styles.badge, styles[tone], className].filter(Boolean).join(' ');

  return <span className={classes} {...rest} />;
}
