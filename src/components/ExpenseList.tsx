import { Expense, Category, Tag } from '../types';
import { formatCurrency } from '../utils/currency';
import './ExpenseList.css';

interface ExpenseListProps {
  expenses: Expense[];
  categories: Category[];
  tags: Tag[];
  onDeleteExpense: (id: string) => void;
}

export function ExpenseList({
  expenses,
  categories,
  tags,
  onDeleteExpense,
}: ExpenseListProps) {
  const getCategoryName = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId)?.name || 'Unknown';
  };

  const getTagName = (tagId: string) => {
    return tags.find((t) => t.id === tagId)?.name || 'Unknown';
  };

  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  if (expenses.length === 0) {
    return (
      <div className="expense-list empty">
        <p>No expenses yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      <div className="total-section">
        <h3>Total Expenses</h3>
        <p className="total-amount">{formatCurrency(totalAmount)}</p>
      </div>

      <div className="expenses-container">
        {expenses.map((expense) => (
          <div key={expense.id} className="expense-item">
            <div className="expense-main">
              <div className="expense-info">
                <h4>{expense.description}</h4>
                <p className="expense-date">
                  {new Date(expense.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <div className="expense-amount">{formatCurrency(expense.amount)}</div>
            </div>

            <div className="expense-meta">
              <span className="category-badge">
                {getCategoryName(expense.category)}
              </span>
              {expense.tags.length > 0 && (
                <div className="tags-list">
                  {expense.tags.map((tagId) => (
                    <span key={tagId} className="tag-badge">
                      {getTagName(tagId)}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              className="btn-delete"
              onClick={() => onDeleteExpense(expense.id)}
              title="Delete this expense"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
