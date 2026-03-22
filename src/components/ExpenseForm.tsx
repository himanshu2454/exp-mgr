import { useState, useEffect } from 'react';
import { Expense, Category, Tag } from '../types';
import { generateId } from '../utils/constants';
import './ExpenseForm.css';

interface ExpenseFormProps {
  categories: Category[];
  tags: Tag[];
  onAddExpense: (expense: Expense) => void;
  onShowCategoryTagManager: () => void;
}

export function ExpenseForm({ categories, tags, onAddExpense, onShowCategoryTagManager }: ExpenseFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categories[0]?.id || '');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    if (!selectedCategory && categories.length > 0) {
      setSelectedCategory(categories[0].id);
    }
  }, [categories, selectedCategory]);

  const handleTagToggle = (tagId: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!description.trim() || !amount || !selectedCategory) {
      alert('Please fill in all required fields');
      return;
    }

    const newExpense: Expense = {
      id: generateId(),
      description: description.trim(),
      amount: parseFloat(amount),
      category: selectedCategory,
      tags: selectedTags,
      date: new Date().toISOString().split('T')[0],
    };

    onAddExpense(newExpense);

    // Reset form
    setDescription('');
    setAmount('');
    setSelectedCategory(categories[0]?.id || '');
    setSelectedTags([]);
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>Add Expense</h2>

      <div className="form-group">
        <label htmlFor="description">Description *</label>
        <input
          id="description"
          type="text"
          placeholder="e.g., Lunch at cafe"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="amount">Amount *</label>
        <input
          id="amount"
          type="number"
          placeholder="0.00"
          step="any"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category *</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Tags</label>
        <div className="tags-wrapper">
          {tags.map((tag) => (
            <label key={tag.id} className="tag-checkbox">
              <input
                type="checkbox"
                checked={selectedTags.includes(tag.id)}
                onChange={() => handleTagToggle(tag.id)}
              />
              <span>{tag.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Add Expense
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={onShowCategoryTagManager}
        >
          Manage Categories & Tags
        </button>
      </div>
    </form>
  );
}
