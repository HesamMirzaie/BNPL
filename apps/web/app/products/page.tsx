import { Button } from '@workspace/ui/components';

// apps/web/app/products/page.tsx
async function getProducts() {
  const res = await fetch('http://localhost:4000/products', {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="grid grid-cols-3 gap-4">
      {products.map((p: { id: string; name: string; price: number }) => (
        <div key={p.id} className="border rounded p-4">
          <p>${p.price}</p>
          <Button>Buy Now</Button>
        </div>
      ))}
    </div>
  );
}
