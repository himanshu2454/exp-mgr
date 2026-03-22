import { useState } from 'react';
import { Category, Tag } from '../types';
import { generateId } from '../utils/constants';
import './CategoryTagManager.css';

interface CategoryTagManagerProps {
  categories: Category[];
  tags: Tag[];
  onAddCategory: (category: Category) => void;
  onAddTag: (tag: Tag) => void;
  onDeleteCategory: (id: string) => void;
  onDeleteTag: (id: string) => void;
  onClose: () => void;
}

export function CategoryTagManager({
  categories,
  tags,
  onAddCategory,
  onAddTag,
  onDeleteCategory,
  onDeleteTag,
  onClose,
}: CategoryTagManagerProps) {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newTagName, setNewTagName] = useState('');
  const [error, setError] = useState('');

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!newCategoryName.trim()) {
      setError('Category name cannot be empty');
      return;
    }

    if (categories.some((c) => c.name.toLowerCase() === newCategoryName.toLowerCase())) {
      setError('Category already exists');
      return;
    }

    onAddCategory({
      id: generateId(),
      name: newCategoryName.trim(),
    });

    setNewCategoryName('');
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!newTagName.trim()) {
      setError('Tag name cannot be empty');
      return;
    }

    if (tags.some((t) => t.name.toLowerCase() === newTagName.toLowerCase())) {
      setError('Tag already exists');
      return;
    }

    onAddTag({
      id: generateId(),
      name: newTagName.trim(),
    });

    setNewTagName('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Manage Categories & Tags</h2>
          <button className="btn-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="modal-body">
          {/* Categories Section */}
          <div className="manager-section">
            <h3>Categories</h3>

            <form onSubmit={handleAddCategory} className="add-form">
              <input
                type="text"
                placeholder="New category name"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
              />
              <button type="submit" className="btn-add">
                Add Category
              </button>
            </form>

            <div className="items-list">
              {categories.map((category) => (
                <div key={category.id} className="item">
                  <span>{category.name}</span>
                  <button
                    className="btn-remove"
                    onClick={() => onDeleteCategory(category.id)}
                    title="Delete category"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Tags Section */}
          <div className="manager-section">
            <h3>Tags</h3>

            <form onSubmit={handleAddTag} className="add-form">
              <input
                type="text"
                placeholder="New tag name"
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
              />
              <button type="submit" className="btn-add">
                Add Tag
              </button>
            </form>

            <div className="items-list">
              {tags.map((tag) => (
                <div key={tag.id} className="item">
                  <span>{tag.name}</span>
                  <button
                    className="btn-remove"
                    onClick={() => onDeleteTag(tag.id)}
                    title="Delete tag"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-primary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
