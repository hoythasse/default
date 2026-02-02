import { useState, useMemo } from 'react';
import type { Repair } from '../types';

interface UseSearchOptions {
  repairs: Repair[];
  minQueryLength?: number;
}

interface UseSearchResult {
  query: string;
  setQuery: (query: string) => void;
  results: Repair[];
  suggestions: string[];
}

const COMMON_SYNONYMS: Record<string, string[]> = {
  'flat': ['puncture', 'tire', 'tube', 'hole'],
  'puncture': ['flat', 'tire', 'tube', 'hole'],
  'gears': ['shifting', 'derailleur', 'cassette', 'cog'],
  'shifting': ['gears', 'derailleur', 'indexing'],
  'brakes': ['stopping', 'brake pads', 'caliper'],
  'squeaky': ['squeal', 'noise', 'squeak'],
  'squeal': ['squeaky', 'noise', 'squeak'],
  'chain': ['drivetrain', 'lube', 'cleaning'],
  'dirty': ['cleaning', 'wash', 'grime'],
  'slow': ['sluggish', 'hesitant', 'delayed'],
  'skip': ['skipping', 'jump', 'slip'],
};

export function useSearch({ repairs, minQueryLength = 2 }: UseSearchOptions): UseSearchResult {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (query.length < minQueryLength) return [];

    const lowerQuery = query.toLowerCase();
    const queryWords = lowerQuery.split(/\s+/);

    // Expand query with synonyms
    const expandedTerms = new Set<string>(queryWords);
    queryWords.forEach(word => {
      if (COMMON_SYNONYMS[word]) {
        COMMON_SYNONYMS[word].forEach(syn => expandedTerms.add(syn));
      }
    });

    // Score each repair based on matches
    const scored = repairs.map(repair => {
      let score = 0;
      const searchableText = [
        repair.title,
        repair.shortDescription,
        ...repair.tags,
        repair.category,
      ].join(' ').toLowerCase();

      expandedTerms.forEach(term => {
        if (repair.title.toLowerCase().includes(term)) score += 10;
        if (repair.tags.some(tag => tag.toLowerCase().includes(term))) score += 5;
        if (repair.shortDescription.toLowerCase().includes(term)) score += 3;
        if (searchableText.includes(term)) score += 1;
      });

      return { repair, score };
    });

    return scored
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(item => item.repair);
  }, [query, repairs, minQueryLength]);

  const suggestions = useMemo(() => {
    if (query.length < 1) return [];

    const allTags = repairs.flatMap(r => r.tags);
    const allTitles = repairs.map(r => r.title);
    const allTerms = [...new Set([...allTags, ...allTitles])];

    return allTerms
      .filter(term => term.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 5);
  }, [query, repairs]);

  return { query, setQuery, results, suggestions };
}
