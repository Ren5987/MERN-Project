import React, { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductDetails, updateProduct } from '../../api/productAPI'
import { getAllCategories } from '../../api/categoryAPI'
import { API } from '../../constants'
import { isLoggedIn } from '../../api/userAPI'
import Swal from 'sweetalert2'

const UpdateProduct = () => {
  let [product, setProduct] = useState({})
  const { id } = useParams()
  let sel_ref = useRef()
  let [categories, setCategories] = useState([])
  let [product_image, setProductImage] = useState('')
  let [success, setSuccess] = useState(false)
  let [loading, setLoading] = useState(true)
  let [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    getAllCategories()
      .then(data => {
        if (data.error) {
          console.log(data.error)
        }
        else {
          setCategories(data.categories)
        }
      })
  }, [])

  useEffect(() => {
    setLoading(true)
    getProductDetails(id)
      .then(data => {
        if (data.error) {
          console.log(data.error)
          setLoading(false)
        }
        else {
          console.log(data)
          setProduct({...data.product, category: data.product?.category?._id})
          if (sel_ref.current) {
            sel_ref.current.value = data.product?.category?._id
          }
          setProductImage(data.product.product_image)
          setSuccess(false)
          setLoading(false)
        }
      })
      .catch(() => setLoading(false))
  }, [success, id])

  let { product_name, product_price, product_description, count_in_stock } = product

  const handleChange = e => {
    if (e.target.name === 'product_image') {
      setProduct({ ...product, [e.target.name]: e.target.files[0] })
    }
    else {
      setProduct({ ...product, [e.target.name]: e.target.value })
    }
  }

  const { token } = isLoggedIn()
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    
    let formdata = new FormData()
    for (var key in product) {
      formdata.append(key, product[key])
    }
    
    try {
      const data = await updateProduct(token, id, formdata)
      if (data.error) {
        console.log(data.error)
        Swal.fire('Error', data.error, 'error')
        setIsSaving(false)
      }
      else {
        Swal.fire({
          title: 'Success',
          text: "Product updated successfully.",
          icon: "success",
          showConfirmButton: false,
          timer: 3000,
          position: 'bottom-right',
          timerProgressBar: true
        })
        setSuccess(true)
        setIsSaving(false)
      }
    } catch (error) {
      Swal.fire('Error', 'Failed to update product', 'error')
      setIsSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-6 md:p-10 relative overflow-hidden">
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-200/30 rounded-full translate-x-20 -translate-y-20"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200/30 rounded-full -translate-x-20 translate-y-20"></div>
        
        <div className="relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent inline-block px-4 py-2 border-4 border-indigo-200 rounded-2xl shadow-lg">
                Update Product
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Edit the details of your existing product
              </p>
            </div>
            <Link
              to="/admin/products"
              className="bg-white/80 backdrop-blur-sm text-indigo-600 font-semibold px-6 py-2.5 rounded-xl border-2 border-indigo-200 hover:bg-indigo-50 hover:border-indigo-400 transition-all duration-300 hover:scale-105 text-center"
            >
              ← Back to Products
            </Link>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <div className="inline-block">
                <div className="w-12 h-12 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600"></div>
              </div>
              <p className="text-gray-500 mt-4">Loading product details...</p>
            </div>
          )}

          {/* Form */}
          {!loading && (
            <form className="space-y-5">
              {/* Product Image Preview */}
              {product_image && (
                <div className="flex flex-col">
                  <label className="mb-1 text-sm font-bold text-gray-700">
                    Current Image
                  </label>
                  <img 
                    src={`${API}/${product_image}`} 
                    alt={product_name} 
                    className="w-32 h-32 object-cover rounded-2xl border-2 border-indigo-200 shadow-md"
                  />
                </div>
              )}

              {/* Product Name */}
              <div className="flex flex-col">
                <label
                  htmlFor="product_name"
                  className="mb-1 text-sm font-bold text-gray-700"
                >
                  Product Name
                </label>
                <input
                  type="text"
                  id="product_name"
                  name="product_name"
                  value={product_name || ''}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 text-gray-800"
                  placeholder="Enter product name"
                />
              </div>

              {/* Price & Stock */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label
                    htmlFor="product_price"
                    className="mb-1 text-sm font-bold text-gray-700"
                  >
                    Price
                  </label>
                  <input
                    type="number"
                    id="product_price"
                    name="product_price"
                    value={product_price || ''}
                    onChange={handleChange}
                    className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 text-gray-800"
                    placeholder="Enter price"
                  />
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="count_in_stock"
                    className="mb-1 text-sm font-bold text-gray-700"
                  >
                    Stock
                  </label>
                  <input
                    type="number"
                    id="count_in_stock"
                    name="count_in_stock"
                    value={count_in_stock || ''}
                    onChange={handleChange}
                    className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 text-gray-800"
                    placeholder="Available quantity"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col">
                <label
                  htmlFor="product_description"
                  className="mb-1 text-sm font-bold text-gray-700"
                >
                  Description
                </label>
                <textarea
                  id="product_description"
                  name="product_description"
                  value={product_description || ''}
                  onChange={handleChange}
                  rows="4"
                  className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 text-gray-800 resize-none"
                  placeholder="Write a short description about the product"
                ></textarea>
              </div>

              {/* Category & Image */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Category */}
                <div className="flex flex-col">
                  <label
                    htmlFor="category"
                    className="mb-1 text-sm font-bold text-gray-700"
                  >
                    Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    defaultValue=""
                    ref={sel_ref}
                    onChange={handleChange}
                    className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 text-gray-800"
                  >
                    <option value="" disabled>
                      Choose a category
                    </option>
                    {
                      categories.length > 0 &&
                      categories.map(category => {
                        return <option value={category._id} key={category._id}>
                          {category.category_name}
                        </option>
                      })
                    }
                  </select>
                </div>

                {/* Image */}
                <div className="flex flex-col">
                  <label
                    htmlFor="product_image"
                    className="mb-1 text-sm font-bold text-gray-700"
                  >
                    New Image (Optional)
                  </label>
                  <input
                    type="file"
                    id="product_image"
                    name="product_image"
                    onChange={handleChange}
                    className="block w-full text-sm text-gray-700 file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-indigo-100 file:to-purple-100 file:text-indigo-700 hover:file:shadow-lg hover:file:scale-105 transition-all duration-300 file:cursor-pointer"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-4">
                <button
                  type="submit"
                  className={`w-full md:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-8 py-3.5 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 ${
                    isSaving ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                  onClick={handleSubmit}
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Updating...
                    </span>
                  ) : (
                    'Update Product'
                  )}
                </button>

                <Link
                  to="/admin/products"
                  className="w-full md:w-auto bg-white/80 backdrop-blur-sm text-gray-700 font-semibold px-6 py-3 rounded-2xl border-2 border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-300 hover:scale-105 text-center"
                >
                  Cancel & Go Back
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default UpdateProduct