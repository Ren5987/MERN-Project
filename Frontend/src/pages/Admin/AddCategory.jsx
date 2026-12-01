import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { addCategory } from '../../api/categoryAPI'
import { isLoggedIn } from '../../api/userAPI'
import Swal from 'sweetalert2'

const AddCategory = () => {
  const [category_name, setCategoryName] = useState('')
  const [loading, setLoading] = useState(false)

  const { token } = isLoggedIn()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!category_name.trim()) {
      return Swal.fire('Required', 'Please enter a category name', 'warning')
    }

    setLoading(true)

    const data = await addCategory(token, category_name)

    setLoading(false)

    if (data?.error) {
      Swal.fire('Error', data.error, 'error')
    } else {
      Swal.fire({
        title: 'Category Added',
        text: 'Do you want to add another category?',
        icon: 'success',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
        confirmButtonColor: '#2563eb',
        cancelButtonColor: '#dc2626'
      }).then(res => {
        if (res.isConfirmed) {
          setCategoryName('')
        } else {
          navigate('/admin/category')
        }
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent inline-block px-4 py-2 border-4 border-indigo-200 rounded-2xl shadow-lg">
              Add New Category
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Create a new category for your products
            </p>
          </div>

          <Link 
            to="/admin/category" 
            className="bg-white/80 backdrop-blur-sm text-indigo-600 font-semibold px-6 py-2.5 rounded-xl border-2 border-indigo-200 hover:bg-indigo-50 hover:border-indigo-400 transition-all duration-300 hover:scale-105"
          >
            ← Back to Categories
          </Link>
        </div>

        {/* Card */}
        <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 max-w-xl relative overflow-hidden">
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200/30 rounded-full translate-x-16 -translate-y-16"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-200/30 rounded-full -translate-x-16 translate-y-16"></div>
          
          <div className="relative z-10 p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="text-sm font-bold text-gray-700 block mb-2">
                  Category Name
                </label>

                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 text-gray-800"
                  placeholder="Enter category name"
                  value={category_name}
                  onChange={e => setCategoryName(e.target.value)}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className={`w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3.5 px-8 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 ${
                    loading ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Saving...
                    </span>
                  ) : (
                    'Add Category'
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddCategory