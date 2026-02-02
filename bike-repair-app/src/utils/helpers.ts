import type { Difficulty, Category } from '../types';

export const difficultyConfig: Record<Difficulty, { label: string; color: string; bgColor: string }> = {
  beginner: {
    label: 'Beginner',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-100',
  },
  intermediate: {
    label: 'Intermediate',
    color: 'text-amber-700',
    bgColor: 'bg-amber-100',
  },
  advanced: {
    label: 'Advanced',
    color: 'text-red-700',
    bgColor: 'bg-red-100',
  },
};

export const categoryConfig: Record<Category, { label: string; icon: string }> = {
  wheels: { label: 'Wheels & Tires', icon: 'circle' },
  drivetrain: { label: 'Drivetrain', icon: 'settings' },
  brakes: { label: 'Brakes', icon: 'octagon' },
  cleaning: { label: 'Cleaning', icon: 'droplets' },
  cables: { label: 'Cables', icon: 'cable' },
};

export function formatTime(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours} hr`;
  }
  return `${hours} hr ${remainingMinutes} min`;
}

export function getTimeRange(beginner: number, experienced: number): string {
  if (beginner === experienced) {
    return formatTime(beginner);
  }
  return `${formatTime(experienced)} - ${formatTime(beginner)}`;
}

export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}
