// Catalogo (mock) de produtos de pet shops parceiros do Animed.
export type Produto = {
  id: string;
  nome: string;
  loja: string;
  preco: number;
  emoji: string;
};

export const PRODUTOS: Produto[] = [
  { id: '1', nome: 'Ração Premier 15kg', loja: 'Mundo Pet', preco: 189.9, emoji: '🦴' },
  { id: '2', nome: 'Antipulgas Bravecto', loja: 'Cobasi', preco: 159.9, emoji: '💊' },
  { id: '3', nome: 'Cama Ortopédica G', loja: 'Petz', preco: 249.9, emoji: '🛏️' },
  { id: '4', nome: 'Brinquedo Mordedor', loja: 'Mundo Pet', preco: 39.9, emoji: '🧸' },
  { id: '5', nome: 'Shampoo Hipoalergênico', loja: 'Cobasi', preco: 54.9, emoji: '🧴' },
  { id: '6', nome: 'Petisco Natural 500g', loja: 'Petz', preco: 34.9, emoji: '🍖' },
];
