import React from 'react';
import { useNavigate } from 'react-router-dom';
import useProductStore from '../Store/ProductStore';
import { Trash2 } from 'lucide-react';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const { deleteProduct } = useProductStore();

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            await deleteProduct(product._id);
        }
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow hover:translate-y-1 duration-300">
            {product.imageURL && (
                <img
                    src={product.imageURL}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg mb-3"
                />
            )}
            <h2 className="text-xl font-bold mb-2">{product.name}</h2>
            <p className="text-gray-600 mb-2 line-clamp-2">{product.discription}</p>
            <p className="text-lg font-semibold text-blue-600 mb-4">₹{product.price}</p>
            <div className="flex gap-2">
                <button
                    onClick={() => navigate(`/detail/${product._id}`)}
                    className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                    View Details
                </button>
                <button
                    onClick={handleDelete}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                    title="Delete product"
                >
                    <Trash2 size={20} />
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
