import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useProductStore from '../Store/ProductStore';
import { ArrowLeft } from 'lucide-react';

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedProduct, loading, error, getProductById } = useProductStore();

  useEffect(() => {
    if (id) {
      getProductById(id);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="bg-gray-100 min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading product...</p>
      </div>
    );
  }

  if (error || !selectedProduct) {
    return (
      <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center">
        <p className="text-lg text-red-600 mb-4">
          {error || 'Product not found'}
        </p>
        <button
          onClick={() => navigate('/')}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="mx-auto max-w-4xl px-4">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition"
        >
          <ArrowLeft size={20} />
          Back to Products
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Image */}
            {selectedProduct.imageURL && (
              <div>
                <img
                  src={selectedProduct.imageURL}
                  alt={selectedProduct.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
            )}

            {/* Product Details */}
            <div>
              <h1 className="text-4xl font-bold mb-4">{selectedProduct.name}</h1>

              <p className="text-2xl font-semibold text-blue-600 mb-4">
                ₹{selectedProduct.price}
              </p>

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  {selectedProduct.discription}
                </p>
              </div>

              <div className="mb-6 p-4 bg-gray-100 rounded-lg">
                <p className="text-sm text-gray-500">
                  Product ID: {selectedProduct._id}
                </p>
                <p className="text-sm text-gray-500">
                  Created: {new Date(selectedProduct.createdAt).toLocaleDateString()}
                </p>
              </div>

              <button
                onClick={() => alert('Added to cart!')}
                className="w-full bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition font-semibold"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
