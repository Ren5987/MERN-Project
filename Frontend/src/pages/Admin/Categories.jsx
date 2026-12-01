import React, { useEffect, useState } from 'react'
import { deleteCategory, getAllCategories } from '../../api/categoryAPI'
import { Link } from 'react-router-dom'
import Swal from 'sweetalert2'
import { isLoggedIn } from '../../api/userAPI'

const Categories = () => {
  const [categories, setCategories] = useState([])
  const [refresh, setRefresh] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const { token } = isLoggedIn()

  useEffect(() => {
    setIsLoading(true)
    getAllCategories()
      .then(data => {
        if (!data?.error) {
          setCategories(data.categories || [])
        } else {
          console.error(data.error)
        }
      })
      .catch(err => {
        console.error(err)
      })
      .finally(() => {
        setIsLoading(false)
        setRefresh(false)
      })
  }, [refresh])

  const handleDelete = id => async (e) => {
    e.preventDefault()

    const res = await Swal.fire({
      title: "Delete Category?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280"
    })

    if (res.isConfirmed) {
      const data = await deleteCategory(id, token)

      if (data?.error) {
        Swal.fire("Error", data.error, "error")
      } else {
        Swal.fire("Deleted!", "Category removed successfully.", "success")
        setRefresh(true)
      }
    }
  }

  // Skeleton rows for loading state
  const renderSkeletonRows = () => {
    return Array.from({ length: 5 }).map((_, idx) => (
      <tr key={idx} className="animate-pulse">
        <td>
          <div className="h-4 w-10 bg-gray-200 rounded mx-auto" />
        </td>
        <td>
          <div className="h-4 w-32 bg-gray-200 rounded mx-auto" />
        </td>
        <td>
          <div className="flex justify-center gap-2">
            <div className="h-8 w-16 bg-gray-200 rounded" />
            <div className="h-8 w-20 bg-gray-200 rounded" />
          </div>
        </td>
      </tr>
    ))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4 md:p-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent inline-block px-4 py-2 border-4 border-indigo-200 rounded-2xl shadow-lg">
              Categories
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              Manage your product categories
            </p>
          </div>

          <Link to="/admin/category/new" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-6 py-3 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 text-center">
            + Add New Category
          </Link>
        </div>

        {/* Card wrapper */}
        <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 relative overflow-hidden">
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-200/30 rounded-full translate-x-20 -translate-y-20"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200/30 rounded-full -translate-x-20 translate-y-20"></div>
          
          <div className="relative z-10 p-0">
            {/* Responsive scroll */}
            <div className="overflow-x-auto">
              <table className="w-full text-center">
                <thead className="bg-gradient-to-r from-indigo-100 to-purple-100">
                  <tr>
                    <th className="py-3 px-4 font-bold text-gray-700">#</th>
                    <th className="py-3 px-4 font-bold text-gray-700">Category Name</th>
                    <th className="py-3 px-4 font-bold text-gray-700">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {isLoading ? (
                    renderSkeletonRows()
                  ) : categories?.length > 0 ? (
                    categories.map((category, i) => (
                      <tr key={category._id} className="border-b border-gray-100 hover:bg-indigo-50/50 transition-all duration-200">
                        <td className="py-3 px-4 font-semibold text-gray-600">{i + 1}</td>
                        <td className="py-3 px-4 font-semibold text-gray-800">
                          {category.category_name}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2 justify-center">
                            <Link
                              to={`/admin/category/edit/${category._id}`}
                              className="px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
                            >
                              Edit
                            </Link>

                            <button
                              onClick={handleDelete(category._id)}
                              className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3">
                        <div className="py-16 text-center">
                          <div className="text-6xl mb-4">📂</div>
                          <h3 className="text-xl font-bold text-gray-700">No categories found</h3>
                          <p className="text-gray-500 mt-2">
                            Click <span className="font-bold text-indigo-600">"Add New Category"</span> to create one.
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Categories