import type { Difficulty } from '../../types';
import { difficultyConfig } from '../../utils/helpers';
import { classNames } from '../../utils/helpers';

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  size?: 'sm' | 'md';
}

export function DifficultyBadge({ difficulty, size = 'md' }: DifficultyBadgeProps) {
  const config = difficultyConfig[difficulty];

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  return (
    <span
      className={classNames(
        'inline-flex items-center font-medium rounded-full',
        config.bgColor,
        config.color,
        sizeStyles[size]
      )}
    >
      {config.label}
    </span>
  );
}
