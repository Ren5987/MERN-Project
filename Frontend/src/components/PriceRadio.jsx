import React, { useState } from 'react'
import { PRICES } from '../constants'

const PriceRadio = ({ handleFilters }) => {
    const [selected, setSelected] = useState('0')

    const handleChange = (e) => {
        const value = e.target.value
        setSelected(value)
        let priceObj = PRICES.find(price => price.id == value)
        handleFilters(priceObj.value, 'product_price')
    }

    return (
        <div className="space-y-1.5">
            {PRICES.map(price => {
                const isChecked = selected === price.id
                return (
                    <label 
                        key={price.id} 
                        className={`flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition-all duration-200 ${
                            isChecked 
                                ? 'bg-indigo-50 text-indigo-700 border-2 border-indigo-200' 
                                : 'hover:bg-gray-50 text-gray-700 border-2 border-transparent hover:border-gray-200'
                        }`}
                    >
                        <input
                            type="radio"
                            name="price-radio"
                            value={price.id}
                            onChange={handleChange}
                            checked={isChecked}
                            className="w-4 h-4 text-indigo-600 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 cursor-pointer"
                        />
                        <span className={`text-sm font-medium ${isChecked ? 'text-indigo-700' : 'text-gray-600'}`}>
                            {price.title}
                        </span>
                        {isChecked && (
                            <span className="ml-auto text-xs font-bold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full">
                                Selected
                            </span>
                        )}
                    </label>
                )
            })}
        </div>
    )
}

export default PriceRadio