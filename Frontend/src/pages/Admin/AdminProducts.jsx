import React, { useEffect, useState } from 'react'
import { deleteProduct, getAllProducts } from '../../api/productAPI'
import { API } from '../../constants'
import { Link } from 'react-router-dom'
import Swal from 'sweetalert2'
import { isLoggedIn } from '../../api/userAPI'

const AdminProducts = () => {
  let [products, setProducts] = useState([])
  const [refresh, setRefresh] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getAllProducts()
      .then(data => {
        if (data.error) {
          console.log(data.error)
          setLoading(false)
        }
        else {
          setProducts(data.products || [])
          setLoading(false)
        }
        setRefresh(false)
      })
      .catch(() => setLoading(false))
  }, [refresh])

  const { token } = isLoggedIn()

  const handleDelete = id => async (e) => {
    e.preventDefault()

    const res = await Swal.fire({
      title: "Delete Product?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280"
    })

    if (res.isConfirmed) {
      const data = await deleteProduct(id, token)

      if (data?.error) {
        Swal.fire("Error", data.error, "error")
      } else {
        Swal.fire("Deleted!", "Product removed successfully.", "success")
        setRefresh(true)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 px-4 py-8">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-6 md:p-8 relative overflow-hidden">
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-200/30 rounded-full translate-x-20 -translate-y-20"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200/30 rounded-full -translate-x-20 translate-y-20"></div>

        <div className="relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent inline-block px-4 py-2 border-4 border-indigo-200 rounded-2xl shadow-lg">
                Products
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Manage your product inventory
              </p>
            </div>

            <Link to="/admin/product/new">
              <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-6 py-3 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                + Add New Product
              </button>
            </Link>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <div className="inline-block">
                <div className="w-12 h-12 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600"></div>
              </div>
              <p className="text-gray-500 mt-4">Loading products...</p>
            </div>
          )}

          {/* Table Wrapper */}
          {!loading && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-indigo-100 to-purple-100 text-gray-700 text-sm md:text-base rounded-xl">
                    <th className="py-3 px-3 text-left font-bold">S.No.</th>
                    <th className="py-3 px-3 text-left font-bold" colSpan={2}>Product</th>
                    <th className="py-3 px-3 text-left font-bold">Unit Price</th>
                    <th className="py-3 px-3 text-left font-bold">Stock</th>
                    <th className="py-3 px-3 text-left font-bold">Rating</th>
                    <th className="py-3 px-3 text-left font-bold">Category</th>
                    <th className="py-3 px-3 text-center font-bold">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {products?.length > 0 &&
                    products.map((product, i) => (
                      <tr
                        key={i}
                        className="border-b border-gray-100 hover:bg-indigo-50/50 transition-all duration-200"
                      >
                        <td className="py-3 px-3 font-semibold text-gray-600">{i + 1}</td>

                        <td className="py-3 px-3">
                          <img
                            src={`${API}/${product.product_image}`}
                            alt={product.product_name}
                            className="w-14 h-14 object-cover rounded-xl shadow-md border-2 border-indigo-100"
                          />
                        </td>

                        <td className="py-3 px-3 font-bold text-gray-800">
                          {product.product_name}
                        </td>

                        <td className="py-3 px-3 font-bold text-indigo-600">
                          Rs. {product.product_price}
                        </td>

                        <td className="py-3 px-3">
                          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${
                            product.count_in_stock > 10 
                              ? 'bg-green-100 text-green-700' 
                              : product.count_in_stock > 0 
                              ? 'bg-yellow-100 text-yellow-700' 
                              : 'bg-red-100 text-red-700'
                          }`}>
                            <span className={`w-2 h-2 rounded-full ${
                              product.count_in_stock > 10 
                                ? 'bg-green-500' 
                                : product.count_in_stock > 0 
                                ? 'bg-yellow-500' 
                                : 'bg-red-500'
                            }`}></span>
                            {product.count_in_stock}
                          </span>
                        </td>

                        <td className="py-3 px-3 font-semibold text-gray-700">
                          {product.rating || 0}
                        </td>

                        <td className="py-3 px-3">
                          <span className="bg-gradient-to-r from-indigo-100 to-purple-100 px-3 py-1 rounded-full text-sm font-semibold text-indigo-700">
                            {product?.category?.category_name || 'Uncategorized'}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-center space-x-2">
                          <Link to={`/admin/product/edit/${product._id}`}>
                            <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                              Update
                            </button>
                          </Link>

                          <button 
                            className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300" 
                            onClick={handleDelete(product._id)}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>

              {/* No products fallback */}
              {products?.length === 0 && (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">📦</div>
                  <h3 className="text-xl font-bold text-gray-700">No products found</h3>
                  <p className="text-gray-500 mt-2">Start adding products to your store</p>
                  <Link to="/admin/product/new">
                    <button className="mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-6 py-3 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                      Add First Product
                    </button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminProducts