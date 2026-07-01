import React, { useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import useProductStore from '../Store/ProductStore';

const Homepage = () => {
  const { products, loading, error, fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="bg-gray-100 min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-100 min-h-screen flex items-center justify-center">
        <p className="text-lg text-red-600">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-3xl font-bold mb-2 text-center">Welcome to ProStore</h1>
        <p className="text-lg text-gray-600 text-center mb-8">
          Your one-stop shop for all your needs!
        </p>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-gray-600">No products available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Homepage;
