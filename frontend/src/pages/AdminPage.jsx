import React, { useEffect, useState } from "react";
import useProductStore from "../Store/ProductStore";
import ProductForm from "../components/ProductForm";
import {
  Edit2,
  Trash2,
  Plus,
  Package,
  AlertCircle,
  Search,
} from "lucide-react";

const AdminPage = () => {
  const { products, loading, error, fetchProducts, deleteProduct } =
    useProductStore();
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter(
          (product) =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.discription
              .toLowerCase()
              .includes(searchTerm.toLowerCase()),
        ),
      );
    }
  }, [searchTerm, products]);

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const totalPrice = products.reduce((sum, product) => sum + product.price, 0);

  if (loading && products.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Package
            className="mx-auto mb-4 text-gray-400 animate-pulse"
            size={48}
          />
          <p className="text-lg text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                Product Dashboard
              </h1>
              <p className="text-gray-600 mt-2">
                Manage your product inventory
              </p>
            </div>
            <button
              onClick={() => {
                setEditingProduct(null);
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg hover:shadow-lg hover:scale-105 transition transform"
            >
              <Plus size={20} />
              Add New Product
            </button>
          </div>

          {/* Stats Cards */}
          {products.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">
                      Total Products
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">
                      {products.length}
                    </p>
                  </div>
                  <Package className="text-blue-500" size={40} />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">
                      Total Value
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">
                      ₹{totalPrice.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-green-100 rounded-full p-3">
                    <span className="text-green-600 font-bold">₹</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">
                      Average Price
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">
                      ₹{Math.round(totalPrice / products.length)}
                    </p>
                  </div>
                  <div className="bg-purple-100 rounded-full p-3">
                    <span className="text-purple-600">↔</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle
              className="text-red-600 flex-shrink-0 mt-0.5"
              size={20}
            />
            <div>
              <p className="text-red-800 font-medium">Error</p>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {products.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <div className="mb-4">
              <Package className="mx-auto text-gray-300" size={64} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              No Products Yet
            </h2>
            <p className="text-gray-600 mb-8">
              Start by creating your first product to get started
            </p>
            <button
              onClick={() => {
                setEditingProduct(null);
                setShowForm(true);
              }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition transform hover:scale-105"
            >
              <Plus size={20} />
              Create First Product
            </button>
          </div>
        ) : (
          <>
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <Search
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search products by name or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Product Name
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Description
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Price
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Image
                      </th>
                      <th className="px-6 py-4 text-center text-sm font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td
                          colSpan="5"
                          className="px-6 py-8 text-center text-gray-500"
                        >
                          <Search
                            className="mx-auto mb-2 text-gray-300"
                            size={32}
                          />
                          <p>No products found matching "{searchTerm}"</p>
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((product, index) => (
                        <tr
                          key={product._id}
                          className={`border-b transition hover:bg-blue-50 ${
                            index % 2 === 0 ? "bg-gray-50" : "bg-white"
                          }`}
                        >
                          <td className="px-6 py-4">
                            <p className="text-sm font-semibold text-gray-900">
                              {product.name}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-600 max-w-xs truncate">
                              {product.discription}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                              ₹{product.price}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {product.imageURL ? (
                              <img
                                src={product.imageURL}
                                alt={product.name}
                                className="h-12 w-12 object-cover rounded-lg shadow-sm hover:shadow-md transition"
                              />
                            ) : (
                              <div className="h-12 w-12 bg-gray-200 rounded-lg flex items-center justify-center">
                                <Package className="text-gray-400" size={20} />
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2 justify-center">
                              <button
                                onClick={() => handleEdit(product)}
                                className="inline-flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg transition transform hover:scale-105 duration-200"
                                title="Edit product"
                              >
                                <Edit2 size={16} />
                                <span className="text-xs font-medium hidden sm:inline">
                                  Edit
                                </span>
                              </button>
                              <button
                                onClick={() => handleDelete(product._id)}
                                className="inline-flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition transform hover:scale-105 duration-200"
                                title="Delete product"
                              >
                                <Trash2 size={16} />
                                <span className="text-xs font-medium hidden sm:inline">
                                  Delete
                                </span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Table Footer */}
              <div className="bg-gray-50 px-6 py-4 border-t">
                <p className="text-sm text-gray-600">
                  Showing{" "}
                  <span className="font-semibold text-gray-900">
                    {filteredProducts.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-gray-900">
                    {products.length}
                  </span>{" "}
                  products
                </p>
              </div>
            </div>
          </>
        )}

        {showForm && (
          <ProductForm product={editingProduct} onClose={handleCloseForm} />
        )}
      </div>
    </div>
  );
};

export default AdminPage;
