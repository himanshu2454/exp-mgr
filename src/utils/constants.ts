import { Category, Tag } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Food' },
  { id: '2', name: 'Transportation' },
  { id: '3', name: 'Utilities' },
  { id: '4', name: 'Entertainment' },
  { id: '5', name: 'Shopping' },
  { id: '6', name: 'Healthcare' },
  { id: '7', name: 'Other' },
];

export const DEFAULT_TAGS: Tag[] = [
  { id: '1', name: 'Personal' },
  { id: '2', name: 'Work' },
  { id: '3', name: 'Shared' },
  { id: '4', name: 'Bills' },
  { id: '5', name: 'Urgent' },
];

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
