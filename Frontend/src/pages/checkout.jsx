import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { saveshippinginfo } from '../components/Reducer/cartActions'
import { useNavigate } from 'react-router-dom'

const Checkout = () => {
    // Get shipping info from Redux
    const reduxShipping = useSelector(store => store.cart.shipping_info) || {}
    
    // Initialize state with Redux data
    const [shipping_info, setShippinginfo] = useState({
        street: reduxShipping.street || '',
        alternate_street: reduxShipping.alternate_street || '',
        city: reduxShipping.city || '',
        state: reduxShipping.state || '',
        postal_code: reduxShipping.postal_code || '',
        country: reduxShipping.country || '',
        phone: reduxShipping.phone || ''
    })

    const dispatch = useDispatch()
    const navigate = useNavigate()
    
    // Get cart items for total calculation
    const cart_items = useSelector(store => store.cart.cart_items || [])
    
    // Calculate total
    const calculateTotal = () => {
        return cart_items.reduce(
            (sum, item) => sum + Number(item.price || item.product_price) * Number(item.quantity || 1), 
            0
        )
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        
        // ✅ SAVE TO REDUX
        dispatch(saveshippinginfo(shipping_info))
        
        // ✅ SAVE TO SESSIONSTORAGE (THIS IS THE KEY FIX)
        const total = calculateTotal()
        sessionStorage.setItem('shippingInfo', JSON.stringify(shipping_info))
        sessionStorage.setItem('amount', total.toString())
        
        console.log('✅ Shipping info saved:', shipping_info)
        console.log('✅ Total saved:', total)
        
        // Navigate to payment
        navigate('/payment')
    }

    const handlechange = (e) => {
        setShippinginfo({...shipping_info, [e.target.name]: e.target.value})
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4">
            <div className="mx-auto max-w-4xl">
                
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        📦 Shipping Information
                    </h1>
                    <p className="text-gray-600 mt-2 font-medium">
                        Please fill in your delivery details below
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mt-4 rounded-full"></div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-sm shadow-xl rounded-3xl border border-indigo-100 p-6 md:p-8">
                    
                    {/* Street Address */}
                    <div className="mb-6">
                        <label htmlFor="street" className="block text-sm font-bold text-black mb-2">
                            🏠 Street Address <span className="text-red-500">*</span>
                        </label>
                        <input 
                            type="text" 
                            name='street' 
                            onChange={handlechange} 
                            value={shipping_info.street} 
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white text-gray-900 placeholder-gray-400"
                            placeholder="Enter your street address"
                            required
                        />
                    </div>

                    {/* Alternate Street Address */}
                    <div className="mb-6">
                        <label htmlFor="alternate_street" className="block text-sm font-bold text-gray-700 mb-2">
                            🏢 Alternate Address <span className="text-gray-400 text-xs">(Optional)</span>
                        </label>
                        <input 
                            type="text" 
                            name='alternate_street' 
                            onChange={handlechange} 
                            value={shipping_info.alternate_street} 
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white text-gray-900 placeholder-gray-400"
                            placeholder="Apartment, suite, or building (optional)"
                        />
                    </div>

                    {/* City and State Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label htmlFor="city" className="block text-sm font-bold text-gray-700 mb-2">
                                🌆 City <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                name='city' 
                                onChange={handlechange} 
                                value={shipping_info.city} 
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white text-gray-900 placeholder-gray-400"
                                placeholder="Enter your city"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="state" className="block text-sm font-bold text-gray-700 mb-2">
                                🗺️ State/Province <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                name='state' 
                                onChange={handlechange} 
                                value={shipping_info.state} 
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white text-gray-900 placeholder-gray-400"
                                placeholder="Enter your state"
                                required
                            />
                        </div>
                    </div>

                    {/* Postal Code and Country Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label htmlFor="postal_code" className="block text-sm font-bold text-gray-700 mb-2">
                                📮 Postal Code <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                name='postal_code' 
                                onChange={handlechange} 
                                value={shipping_info.postal_code} 
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white text-gray-900 placeholder-gray-400"
                                placeholder="Enter postal code"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="country" className="block text-sm font-bold text-gray-700 mb-2">
                                🌍 Country <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                name='country' 
                                onChange={handlechange} 
                                value={shipping_info.country} 
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white text-gray-900 placeholder-gray-400"
                                placeholder="Enter your country"
                                required
                            />
                        </div>
                    </div>

                    {/* Phone Number */}
                    <div className="mb-8">
                        <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">
                            📱 Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input 
                            type="text" 
                            name='phone' 
                            onChange={handlechange} 
                            value={shipping_info.phone} 
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white text-gray-900 placeholder-gray-400"
                            placeholder="Enter your phone number"
                            required
                        />
                    </div>

                    {/* Summary Card */}
                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-4 mb-8 border border-indigo-100">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-indigo-600">📋</span>
                            <span className="font-bold text-gray-700">Order Summary</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Items in cart:</span>
                            <span className="font-semibold text-gray-800">
                                {cart_items.length} items
                            </span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Total amount:</span>
                            <span className="font-extrabold text-indigo-600">
                                Rs. {calculateTotal()}
                            </span>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button 
                            type="submit"
                            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-6 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-0 flex items-center justify-center gap-2"
                        >
                            <span>💳</span>
                            Proceed to Payment
                            <span>→</span>
                        </button>
                        
                        <button 
                            type='button'
                            onClick={() => navigate('/cart')}
                            className="flex-1 bg-white/80 backdrop-blur-sm text-indigo-600 font-bold py-4 px-6 rounded-2xl border-2 border-indigo-200 hover:bg-indigo-50 hover:border-indigo-400 transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            <span>←</span>
                            Back to Cart
                        </button>
                    </div>

                    <div className="mt-6 text-center text-xs text-gray-400 italic">
                        All fields marked with <span className="text-red-500">*</span> are required
                    </div>
                </form>

                {/* Progress Indicator */}
                <div className="mt-8 flex justify-center items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-indigo-600"></div>
                        <span className="text-xs font-semibold text-indigo-600">Shipping</span>
                    </div>
                    <div className="w-16 h-0.5 bg-gray-300"></div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                        <span className="text-xs text-gray-400">Payment</span>
                    </div>
                    <div className="w-16 h-0.5 bg-gray-300"></div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                        <span className="text-xs text-gray-400">Confirm</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Checkout