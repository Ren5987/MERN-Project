import React from 'react'
import { Link } from 'react-router-dom'
import { API } from '../constants'

const ProductCard = ({ product }) => {
  return (
    <div className="w-full">
      <div className="group w-full overflow-hidden bg-white/80 backdrop-blur-sm rounded-2xl border border-indigo-100 shadow-lg hover:shadow-2xl hover:scale-105 hover:border-indigo-300 transition-all duration-300">
        
        {/* Image */}
        <Link to={`/product/${product._id}`} className="block">
          <div className="aspect-[4/3] w-full bg-gradient-to-br from-indigo-50 to-purple-50 rounded-t-2xl overflow-hidden">
            <img
              src={`${API}/${product.product_image}`}
              alt={product.product_name || 'Product'}
              className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-110"
              loading="lazy"
            />
          </div>
        </Link>

        {/* Content */}
        <div className="p-4">
          <h3 className="line-clamp-2 min-h-[2.75rem] text-sm font-bold text-gray-800 sm:text-base group-hover:text-indigo-600 transition-colors duration-300">
            {product.product_name}
          </h3>

          <p className="mt-2 text-lg font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Rs. {product.product_price}
          </p>

          <div className="mt-4">
            <Link
              to={`/product/${product._id}`}
              className="inline-flex w-full items-center justify-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-4 py-2.5 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard