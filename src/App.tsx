import { useState, useEffect } from 'react';
import { Expense, Category, Tag } from './types';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { CategoryTagManager } from './components/CategoryTagManager';
import { DEFAULT_CATEGORIES, DEFAULT_TAGS } from './utils/constants';
import {
  fetchExpensesAPI, addExpenseAPI, deleteExpenseAPI,
  fetchCategoriesAPI, addCategoryAPI, deleteCategoryAPI,
  fetchTagsAPI, addTagAPI, deleteTagAPI
} from './api';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [showManager, setShowManager] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        let [exp, cats, tgs] = await Promise.all([
          fetchExpensesAPI(),
          fetchCategoriesAPI(),
          fetchTagsAPI()
        ]);

        if (cats.length === 0) {
          cats = await Promise.all(DEFAULT_CATEGORIES.map(c => addCategoryAPI({ name: c.name })));
        }
        if (tgs.length === 0) {
          tgs = await Promise.all(DEFAULT_TAGS.map(t => addTagAPI({ name: t.name })));
        }

        setExpenses(exp);
        setCategories(cats);
        setTags(tgs);
      } catch (err) {
        console.error('Error fetching data:', err);
      }
    };
    loadData();
  }, []);

  const handleAddExpense = async (expense: Expense) => {
    try {
      const { id, ...expenseData } = expense; // Strip purely local ID
      const saved = await addExpenseAPI(expenseData);
      setExpenses([saved, ...expenses]);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    try {
      await deleteExpenseAPI(id);
      setExpenses(expenses.filter((e) => e.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddCategory = async (category: Category) => {
    try {
      const { id, ...categoryData } = category;
      const saved = await addCategoryAPI(categoryData);
      setCategories([...categories, saved]);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddTag = async (tag: Tag) => {
    try {
      const { id, ...tagData } = tag;
      const saved = await addTagAPI(tagData);
      setTags([...tags, saved]);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    try {
      await deleteCategoryAPI(id);
      setCategories(categories.filter((c) => c.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteTag = async (id: string) => {
    try {
      await deleteTagAPI(id);
      setTags(tags.filter((t) => t.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Expense Tracker</h1>
      </header>

      <main className="app-main">
        <ExpenseForm
          categories={categories}
          tags={tags}
          onAddExpense={handleAddExpense}
          onShowCategoryTagManager={() => setShowManager(true)}
        />

        <ExpenseList
          expenses={expenses}
          categories={categories}
          tags={tags}
          onDeleteExpense={handleDeleteExpense}
        />
      </main>

      {showManager && (
        <CategoryTagManager
          categories={categories}
          tags={tags}
          onAddCategory={handleAddCategory}
          onAddTag={handleAddTag}
          onDeleteCategory={handleDeleteCategory}
          onDeleteTag={handleDeleteTag}
          onClose={() => setShowManager(false)}
        />
      )}
    </div>
  );
}

export default App;
