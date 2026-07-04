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
];

export const getProducts = (): Product[] => {
  return products;
};

export const getProductById = (id: number): Product | undefined => {
  return products.find((product) => product.id === id);
};
