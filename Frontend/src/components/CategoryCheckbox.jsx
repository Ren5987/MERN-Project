import React, { useEffect, useState } from 'react'
import { getAllCategories } from '../api/categoryAPI'

const CategoryCheckbox = ({ handleFilters }) => {
    let [categories, setCategories] = useState([])
    let [selected, setSelected] = useState([])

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

    const handleChange = (e) => {
        let newSelected = [...selected]
        let categoryExists = newSelected.findIndex(category => category === e.target.value)

        if (categoryExists === -1) {
            newSelected.push(e.target.value)
        }
        else {
            newSelected.splice(categoryExists, 1)
        }
        setSelected(newSelected)
        handleFilters(newSelected, 'category')
    }

    return (
        <div className="space-y-2">
            {categories.length > 0 ? (
                categories.map(category => {
                    const isChecked = selected.includes(category._id)
                    return (
                        <label 
                            key={category._id} 
                            className={`flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition-all duration-200 ${
                                isChecked 
                                    ? 'bg-indigo-50 text-indigo-700 border-2 border-indigo-200' 
                                    : 'hover:bg-gray-50 text-gray-700 border-2 border-transparent hover:border-gray-200'
                            }`}
                        >
                            <input
                                type="checkbox"
                                value={category._id}
                                onChange={handleChange}
                                checked={isChecked}
                                className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 cursor-pointer"
                            />
                            <span className={`text-sm font-medium ${isChecked ? 'text-indigo-700' : 'text-gray-600'}`}>
                                {category.category_name}
                            </span>
                            {isChecked && (
                                <span className="ml-auto text-xs font-bold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full">
                                    ✓
                                </span>
                            )}
                        </label>
                    )
                })
            ) : (
                <div className="text-center py-4">
                    <div className="w-8 h-8 border-2 border-indigo-200 rounded-full animate-spin border-t-indigo-600 mx-auto"></div>
                    <p className="text-xs text-gray-400 mt-2">Loading categories...</p>
                </div>
            )}
        </div>
    )
}

export default CategoryCheckbox