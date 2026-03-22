import { Expense, Category, Tag } from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchExpensesAPI = async (): Promise<Expense[]> => {
  const res = await fetch(`${API_URL}/expenses`);
  if (!res.ok) throw new Error('Failed to fetch expenses');
  return res.json();
};

export const addExpenseAPI = async (expense: Partial<Expense>): Promise<Expense> => {
  const res = await fetch(`${API_URL}/expenses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense)
  });
  if (!res.ok) throw new Error('Failed to add expense');
  return res.json();
};

export const deleteExpenseAPI = async (id: string): Promise<void> => {
  const res = await fetch(`${API_URL}/expenses/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete expense');
};

export const fetchCategoriesAPI = async (): Promise<Category[]> => {
  const res = await fetch(`${API_URL}/categories`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
};

export const addCategoryAPI = async (category: Partial<Category>): Promise<Category> => {
  const res = await fetch(`${API_URL}/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(category)
  });
  if (!res.ok) throw new Error('Failed to add category');
  return res.json();
};

export const deleteCategoryAPI = async (id: string): Promise<void> => {
  const res = await fetch(`${API_URL}/categories/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete category');
};

export const fetchTagsAPI = async (): Promise<Tag[]> => {
  const res = await fetch(`${API_URL}/tags`);
  if (!res.ok) throw new Error('Failed to fetch tags');
  return res.json();
};

export const addTagAPI = async (tag: Partial<Tag>): Promise<Tag> => {
  const res = await fetch(`${API_URL}/tags`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tag)
  });
  if (!res.ok) throw new Error('Failed to add tag');
  return res.json();
};

export const deleteTagAPI = async (id: string): Promise<void> => {
  const res = await fetch(`${API_URL}/tags/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete tag');
};
