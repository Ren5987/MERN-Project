import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductDetails, getRelatedProducts } from '../api/productAPI'
import { API } from '../constants'
import ProductCard from '../components/ProductCard'
import { useDispatch } from 'react-redux'
import { addToCart } from '../components/Reducer/cartActions'

const ProductDetails = () => {
    const { id } = useParams()

    let [product, setProduct] = useState({})
    let [quantity, setQuantity] = useState(1)
    let [relatedProducts, setRelatedProducts] = useState([])
    let [loading, setLoading] = useState(true)
    let [error, setError] = useState('')

    const handleChange = e => {
        setQuantity(e.target.value)
    }

    const dispatch = useDispatch()

    const handleAddToCart = e => {
        e.preventDefault()
        dispatch(addToCart(product, quantity))
    }

    useEffect(() => {
        setLoading(true)
        getProductDetails(id)
            .then(data => {
                if (data.error) {
                    setError(data.error)
                    setLoading(false)
                } else {
                    setProduct(data.product)
                    getRelatedProducts(id)
                        .then(data => {
                            if (data.error) {
                                console.log(data.error)
                            }
                            else {
                                setRelatedProducts(data.products)
                            }
                            setLoading(false)
                        })
                }
            })
    }, [id])

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4">
            <div className="max-w-7xl mx-auto">
                
                {/* Loading State */}
                {loading && (
                    <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-8 md:p-12 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-200/30 rounded-full translate-x-20 -translate-y-20"></div>
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200/30 rounded-full -translate-x-20 translate-y-20"></div>
                        
                        <div className="relative z-10">
                            <div className="inline-block">
                                <div className="w-16 h-16 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-700 mt-4">Loading product...</h3>
                            <p className="text-gray-500 text-sm mt-2">Please wait while we fetch the details</p>
                        </div>
                    </div>
                )}

                {/* Error State */}
                {error && !loading && (
                    <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-red-200 p-8 md:p-12 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-red-200/30 rounded-full translate-x-20 -translate-y-20"></div>
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-200/30 rounded-full -translate-x-20 translate-y-20"></div>
                        
                        <div className="relative z-10">
                            <div className="text-6xl mb-4">⚠️</div>
                            <h3 className="text-2xl font-bold text-red-600">Error Loading Product</h3>
                            <p className="text-gray-600 mt-2">{error}</p>
                            <Link to="/products">
                                <button className="mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 px-6 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                                    ← Back to Products
                                </button>
                            </Link>
                        </div>
                    </div>
                )}

                {/* Product Details */}
                {!loading && !error && product && (
                    <>
                        {/* Back Button */}
                        <Link to="/products" className="inline-flex items-center gap-2 text-indigo-600 hover:text-purple-600 font-semibold mb-6 transition-colors group">
                            <span className="group-hover:-translate-x-1 transition-transform">←</span>
                            Back to Products
                        </Link>

                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
                            {/* Image Section */}
                            <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-4 md:p-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-200/30 rounded-full translate-x-20 -translate-y-20"></div>
                                <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200/30 rounded-full -translate-x-20 translate-y-20"></div>
                                
                                <div className="relative z-10 aspect-square w-full bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl">
                                    <img
                                        src={`${API}/${product.product_image}`}
                                        alt={product.product_name}
                                        className="h-full w-full object-contain p-4"
                                        loading="lazy"
                                    />
                                </div>
                            </div>

                            {/* Details Section */}
                            <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-6 md:p-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-200/30 rounded-full translate-x-16 -translate-y-16"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-200/30 rounded-full -translate-x-16 translate-y-16"></div>
                                
                                <div className="relative z-10 flex flex-col gap-5">
                                    {/* Product Badge - FIXED: Access category_name */}
                                    <div className="flex items-center gap-3">
                                        <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                            {product.category?.category_name || 'Product'}
                                        </span>
                                        <span className="text-xs text-gray-400">
                                            SKU: #{product._id || product.id}
                                        </span>
                                    </div>

                                    <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
                                        {product.product_name}
                                    </h2>

                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                                        <span className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                            Rs. {product.product_price}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-gray-600">
                                            <span className="text-green-500">●</span>
                                            In Stock: {product.count_in_stock}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-gray-600">
                                            ⭐ {product.rating || '4.5'}
                                        </span>
                                    </div>

                                    <div className="border-t border-gray-200 pt-5">
                                        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                                            Description
                                        </h3>
                                        <p className="mt-3 leading-relaxed text-gray-600">
                                            {product.product_description}
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                                Quantity
                                            </label>
                                            <input
                                                type="number"
                                                defaultValue={1}
                                                min={1}
                                                max={product.count_in_stock}
                                                onChange={handleChange}
                                                className="w-28 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 text-gray-800"
                                            />
                                        </div>

                                        <button
                                            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-6 py-3 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 active:scale-[0.98] sm:w-auto flex items-center justify-center gap-2"
                                            onClick={handleAddToCart}
                                        >
                                            <span>🛒</span>
                                            Add to Cart
                                        </button>
                                    </div>

                                    <p className="text-xs text-gray-400">
                                        Available stock may change during checkout.
                                    </p>

                                    {/* Product Features */}
                                    <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-gray-200">
                                        <div className="text-center">
                                            <span className="text-xl block">🚚</span>
                                            <p className="text-xs text-gray-500">Free Shipping</p>
                                        </div>
                                        <div className="text-center">
                                            <span className="text-xl block">🔄</span>
                                            <p className="text-xs text-gray-500">30 Days Return</p>
                                        </div>
                                        <div className="text-center">
                                            <span className="text-xl block">🔒</span>
                                            <p className="text-xs text-gray-500">Secure Checkout</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {/* Related Products */}
                {!loading && !error && relatedProducts.length > 0 && (
                    <div className="mt-12">
                        <div className="bg-white/60 backdrop-blur-sm rounded-3xl border border-indigo-100 p-6 md:p-8">
                            <div className="flex items-end justify-between gap-4 mb-6">
                                <div>
                                    <h2 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                        Related Products
                                    </h2>
                                    <div className="w-16 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mt-2"></div>
                                </div>
                                <Link to="/products" className="text-sm font-semibold text-indigo-600 hover:text-purple-600 transition-colors">
                                    View All →
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                                {relatedProducts.slice(0, 4).map(product => {
                                    return (
                                        <div key={product?._id || product?.id} className="hover:scale-105 transition-transform duration-300">
                                            <ProductCard product={product} />
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {!loading && !error && relatedProducts.length === 0 && (
                    <div className="mt-8 text-center bg-white/60 backdrop-blur-sm rounded-3xl border border-indigo-100 p-8">
                        <p className="text-gray-500">No related products found.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ProductDetails