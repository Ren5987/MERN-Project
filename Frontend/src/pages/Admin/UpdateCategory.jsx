import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getCategoryDetails, updateCategory } from '../../api/categoryAPI'
import { isLoggedIn } from '../../api/userAPI'
import Swal from 'sweetalert2'

const UpdateCategory = () => {
  const [category_name, setCategoryName] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  const { id } = useParams()
  const { token } = isLoggedIn()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        setIsLoading(true)
        const data = await getCategoryDetails(id)

        if (data?.error) {
          console.error(data.error)
          Swal.fire('Error', data.error, 'error')
        } else {
          setCategoryName(data.category?.category_name || '')
        }
      } catch (err) {
        console.error(err)
        Swal.fire('Error', 'Failed to fetch category details', 'error')
      } finally {
        setIsLoading(false)
      }
    }

    fetchCategory()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!category_name.trim()) {
      return Swal.fire('Required', 'Please enter a category name', 'warning')
    }

    setIsSaving(true)

    try {
      const data = await updateCategory(token, id, category_name)

      if (data?.error) {
        Swal.fire('Error', data.error, 'error')
      } else {
        Swal.fire('Success', 'Category updated successfully', 'success')
        navigate('/admin/category')
      }
    } catch (err) {
      console.error(err)
      Swal.fire('Error', 'Something went wrong while updating', 'error')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent inline-block px-4 py-2 border-4 border-indigo-200 rounded-2xl shadow-lg">
              Update Category
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Edit the details of your existing category
            </p>
          </div>

          <Link 
            to="/admin/category" 
            className="bg-white/80 backdrop-blur-sm text-indigo-600 font-semibold px-6 py-2.5 rounded-xl border-2 border-indigo-200 hover:bg-indigo-50 hover:border-indigo-400 transition-all duration-300 hover:scale-105 text-center"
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
            {isLoading ? (
              // Skeleton loader
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-bold text-gray-700 block mb-2">
                    Category Name
                  </label>
                  <div className="h-12 bg-gray-200 rounded-xl animate-pulse" />
                </div>
                <div className="h-12 bg-gray-200 rounded-xl w-40 animate-pulse" />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="category_name" className="text-sm font-bold text-gray-700 block mb-2">
                    Category Name
                  </label>
                  <input
                    type="text"
                    id="category_name"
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
                      isSaving ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                    disabled={isSaving}
                  >
                    {isSaving ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Updating...
                      </span>
                    ) : (
                      'Update Category'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default UpdateCategory