import { Category } from '../types/category';

export const categories: Category[] = [
  {
    id: 1,
    category: 'Religious',
  },
  {
    id: 2,
    category: 'Acadamic',
  },
  {
    id: 3,
    category: 'children',
  },
  {
    id: 4,
    category: 'Textbooks',
    parent_category_id: 2,
  },
  {
    id: 5,
    category: 'Picture Books',
    parent_category_id: 3,
  },
  {
    id: 6,
    category: 'Scripture books',
    parent_category_id: 1,
  },
  {
    id: 7,
    category: 'Devotional Books',
    parent_category_id: 1,
  },
  {
    id: 8,
    category: 'Reference Books',
    parent_category_id: 2,
  },
];
