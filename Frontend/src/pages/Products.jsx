import React, { useEffect, useState } from "react";
import CategoryCheckbox from "../components/CategoryCheckbox";
import PriceRadio from "../components/PriceRadio";
import ProductCard from "../components/ProductCard";
import { getAllProducts, getFilteredProducts } from "../api/productAPI";

const Products = () => {
    const [filters, setFilters] = useState({
        category: [],
        product_price: [],
    });

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        getFilteredProducts(filters)
            .then((data) => {
                if (data.error) {
                    console.log(data.error);
                    setLoading(false);
                }
                else {
                    setProducts(data?.products || []);
                    setLoading(false);
                }
            })
            .catch(() => setLoading(false));
    }, [filters]);

    const handleFilters = (filter, filterBy) => {
        setFilters((prev) => ({ ...prev, [filterBy]: filter }));
    };

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-4 md:px-6 md:py-6">
            <div className="mx-auto max-w-7xl">
                
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Products</h1>
                    <p className="text-gray-500 mt-1">{products.length} products available</p>
                    <div className="h-1 w-16 bg-indigo-600 rounded-full mt-2"></div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                    {/* Sidebar Filters */}
                    <aside className="md:col-span-3 lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 md:sticky md:top-4">
                            
                            {/* Deals */}
                            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
                                Deals
                            </h2>

                            <div className="space-y-1.5">
                                <a
                                    href="#"
                                    className="block text-sm text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
                                >
                                    Daily Deals
                                </a>
                                <a
                                    href="#"
                                    className="block text-sm text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
                                >
                                    Top Deals
                                </a>
                                <a
                                    href="#"
                                    className="block text-sm text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
                                >
                                    Flash Sales
                                </a>
                                <a
                                    href="#"
                                    className="block text-sm text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
                                >
                                    Most Popular
                                </a>
                            </div>

                            <hr className="my-4 border-gray-200" />

                            {/* Departments */}
                            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
                                Departments
                            </h2>

                            <div>
                                <CategoryCheckbox handleFilters={handleFilters} />
                            </div>

                            <hr className="my-4 border-gray-200" />

                            {/* Prices */}
                            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
                                Prices
                            </h2>

                            <div>
                                <PriceRadio handleFilters={handleFilters} />
                            </div>

                            <hr className="my-4 border-gray-200" />

                            {/* Avg Reviews */}
                            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
                                Avg. Reviews
                            </h2>

                            <div className="space-y-1.5">
                                {[1, 2, 3, 4, 5].map((val) => (
                                    <a
                                        href="#"
                                        key={val}
                                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-yellow-50 transition-colors"
                                        onClick={(e) => { e.preventDefault(); handleFilters(val, 'rating') }}
                                    >
                                        <div className="flex text-yellow-500 text-sm">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <span key={i}>{i < val ? "★" : "☆"}</span>
                                            ))}
                                        </div>
                                        <span className="text-xs text-gray-400">({val})</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Product Cards */}
                    <main className="md:col-span-9 lg:col-span-10">
                        {/* Loading State */}
                        {loading && (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                                <div className="inline-block">
                                    <div className="w-12 h-12 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600"></div>
                                </div>
                                <p className="text-gray-500 mt-4">Loading products...</p>
                            </div>
                        )}

                        {/* Products Grid */}
                        {!loading && (
                            <>
                                {/* Results Count */}
                                <div className="flex items-center justify-between mb-4">
                                    <p className="text-sm text-gray-500">
                                        Showing <span className="font-semibold text-gray-900">{products.length}</span> products
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-400">Sort by:</span>
                                        <select className="text-sm border border-gray-300 text-black rounded-lg px-3 py-1.5 bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none">
                                            <option>Relevance</option>
                                            <option>Price: Low to High</option>
                                            <option>Price: High to Low</option>
                                            <option>Rating</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                    {products.map((product) => (
                                        <ProductCard key={product?._id ?? product?.id} product={product} />
                                    ))}
                                </div>

                                {products.length === 0 && (
                                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                                        <h3 className="text-lg font-semibold text-gray-900">No products found</h3>
                                        <p className="text-gray-500 mt-2">Try adjusting your filters</p>
                                        <button 
                                            onClick={() => setFilters({ category: [], product_price: [] })}
                                            className="mt-4 bg-indigo-600 text-white font-medium py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
                                        >
                                            Clear Filters
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Products;