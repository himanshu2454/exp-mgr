export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  tags: string[];
  date: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Tag {
  id: string;
  name: string;
}

export interface AppState {
  expenses: Expense[];
  categories: Category[];
  tags: Tag[];
}
