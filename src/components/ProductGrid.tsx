'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/store/useStore';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  images?: string[];
}

export default function ProductGrid({ title, category }: { title: string, category?: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, wishlist, toggleWishlist } = useStore();

  useEffect(() => {
    async function fetchProducts() {
      try {
        const url = category ? `/api/products?category=${category}` : '/api/products';
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          if (data.length === 0) {
            // Generate some mock products if database is empty for demo purposes
            setProducts(Array.from({ length: 8 }).map((_, i) => ({
              _id: `mock-${category}-${i}`,
              name: `${category ? category.slice(0, -1) : 'Elegant Item'} ${i + 1}`,
              price: Math.floor(Math.random() * 10000) + 2000,
              category: category || 'Mixed',
            })));
          } else {
            setProducts(data);
          }
        }
      } catch (error) {
        console.error('Failed to fetch products', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [category]);

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-serif font-bold mb-8">{title}</h1>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="overflow-hidden flex flex-col animate-pulse">
              <div className="aspect-[3/4] bg-slate-200 w-full" />
              <CardContent className="p-4 space-y-3">
                <div className="h-4 bg-slate-200 rounded w-1/3" />
                <div className="h-5 bg-slate-200 rounded w-3/4" />
                <div className="h-5 bg-slate-200 rounded w-1/4" />
                <div className="h-10 bg-slate-200 rounded w-full mt-4" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <Card key={product._id} className="overflow-hidden flex flex-col group relative">
              <button
                onClick={() => toggleWishlist(product._id)}
                className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
              >
                <Heart className={cn("w-5 h-5", wishlist.includes(product._id) ? "fill-red-500 text-red-500" : "text-slate-600")} />
              </button>

              <div className={cn(
                "aspect-[3/4] w-full relative",
                product.images?.[0] ? "bg-slate-100" : ['bg-rose-100', 'bg-blue-100', 'bg-emerald-100', 'bg-amber-100', 'bg-purple-100'][i % 5]
              )}>
                {product.images?.[0] && (
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                )}
                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors pointer-events-none" />
              </div>

              <CardContent className="p-4 flex flex-col flex-grow">
                <div className="text-sm text-slate-500 mb-1">{product.category}</div>
                <h3 className="font-semibold text-lg mb-2 line-clamp-1">{product.name}</h3>
                <div className="font-bold mb-4">₹{product.price.toLocaleString('en-IN')}</div>
                <Button className="w-full mt-auto" onClick={() => handleAddToCart(product)}>
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
