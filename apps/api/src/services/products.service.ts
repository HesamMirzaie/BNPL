export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'MacBook Pro',
    price: 1999,
    imageUrl: '',
  },
  {
    id: 2,
    name: 'iPhone',
    price: 999,
    imageUrl: '',
  },
  {
    id: 3,
    name: 'iPad',
    price: 500,
    imageUrl: '',
  },
  {
    id: 4,
    name: 'TV',
    price: 800,
    imageUrl: '',
  },
  {
    id: 5,
    name: 'Guitar',
    price: 1200,
    imageUrl: '',
  },
];

export const getProducts = (): Product[] => {
  return products;
};

export const getProductById = (id: number): Product | undefined => {
  return products.find((product) => product.id === id);
};
