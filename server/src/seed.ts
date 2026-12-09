// Демо-меню кофейни. Для реального клиента замените на его товары и фото.
// Фото лежат в webapp/public/photos и отдаются как статика.
import type { Category } from './types.ts';

export const seedCategories: Category[] = [
  { id: 'coffee', name: 'Кофе' },
  { id: 'cold', name: 'Холодные напитки' },
  { id: 'tea', name: 'Чай' },
  { id: 'dessert', name: 'Десерты' },
  { id: 'breakfast', name: 'Завтраки' }
];

export const seedProducts = [
  { categoryId: 'coffee', name: 'Капучино', description: 'Классический, на зерне тёмной обжарки. Плотная молочная пенка.', unit: '250 мл', price: 220, emoji: '☕', color: '#e6c49f', photo: '/photos/cappuccino.jpg', inStock: true },
  { categoryId: 'coffee', name: 'Латте', description: 'Нежный, много молока, латте-арт. Можно с сиропом.', unit: '300 мл', price: 240, emoji: '☕', color: '#f3d9b1', photo: '/photos/latte.jpg', inStock: true },
  { categoryId: 'coffee', name: 'Флэт уайт', description: 'Двойной шот и тонкая пенка: кофейный вкус ярче, чем в латте.', unit: '200 мл', price: 250, emoji: '☕', color: '#dcc3a8', photo: '/photos/flatwhite.jpg', inStock: true },
  { categoryId: 'coffee', name: 'Эспрессо', description: 'Плотный и короткий. Хорошая база для оценки зерна.', unit: '60 мл', price: 160, emoji: '☕', color: '#d9b994', photo: '/photos/espresso.jpg', inStock: true },
  { categoryId: 'cold', name: 'Айс-латте', description: 'Эспрессо, холодное молоко и лёд. Освежает в жару.', unit: '350 мл', price: 260, emoji: '🧊', color: '#cfe0d0', photo: '/photos/iced.jpg', inStock: true },
  { categoryId: 'cold', name: 'Эспрессо-тоник', description: 'Шот эспрессо на тонике со льдом и долькой апельсина.', unit: '300 мл', price: 290, emoji: '🍊', color: '#f3d9b1', photo: '/photos/iced.jpg', inStock: true },
  { categoryId: 'tea', name: 'Матча-латте', description: 'Церемониальная матча на молоке. Можно холодной или горячей.', unit: '300 мл', price: 280, emoji: '🍵', color: '#d6e8c8', photo: '/photos/matcha.jpg', inStock: true },
  { categoryId: 'tea', name: 'Чай улун «Молочный»', description: 'Сливочный аромат, мягкий вкус. Завариваем в чайнике.', unit: '400 мл', price: 200, emoji: '🍵', color: '#d6e8c8', inStock: true },
  { categoryId: 'dessert', name: 'Чизкейк', description: 'Классический, на песочной основе. Варёная сгущёнка или ягоды.', unit: '120 г', price: 290, emoji: '🍰', color: '#f0d8c8', photo: '/photos/cheesecake.jpg', inStock: true },
  { categoryId: 'dessert', name: 'Круассан с миндальным кремом', description: 'Слоёное тесто, франгипан, лепестки миндаля.', unit: '1 шт', price: 180, emoji: '🥐', color: '#f3d9b1', photo: '/photos/croissant.jpg', inStock: true },
  { categoryId: 'breakfast', name: 'Круассан с лососем', description: 'Слабосолёная форель, сливочный сыр, рукола.', unit: '1 шт', price: 320, emoji: '🥐', color: '#efc7b8', photo: '/photos/croissant.jpg', inStock: true },
  { categoryId: 'breakfast', name: 'Сырники', description: 'На рицотто, со сметаной и ягодным соусом. Заканчиваются быстро.', unit: '3 шт', price: 340, emoji: '🥞', color: '#f0d8c8', inStock: false }
];
