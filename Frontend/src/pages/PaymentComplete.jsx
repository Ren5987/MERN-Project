import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { isLoggedIn } from '../api/userAPI'
import { placeOrder } from '../api/orderApi'
import { Link, useNavigate } from 'react-router-dom'
import { clearcart } from '../components/Reducer/cartActions'

const PaymentComplete = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cart_items = useSelector(store => store.cart.cart_items || [])
  const user = isLoggedIn()
  const total = sessionStorage.getItem('amount') || 0
  
  // Get shipping info from Redux OR sessionStorage (backup)
  const reduxShipping = useSelector(store => store.cart.shipping_info) || {}
  const sessionShipping = JSON.parse(sessionStorage.getItem('shippingInfo')) || {}
  
  // Merge: sessionStorage as backup if Redux is empty
  const shipping_info = Object.keys(reduxShipping).length > 0 ? reduxShipping : sessionShipping
  
  const [loading, setLoading] = useState(true)
  const [orderData, setOrderData] = useState(null)
  const [error, setError] = useState('')

  // Debug: Log what we have
  console.log('🔍 Redux shipping:', reduxShipping)
  console.log('🔍 Session shipping:', sessionShipping)
  console.log('🔍 Final shipping:', shipping_info)
  console.log('🔍 Cart items:', cart_items)
  console.log('🔍 Total:', total)

  useEffect(() => {
    // Check if cart is empty
    if (!cart_items || cart_items.length === 0) {
      setError('Your cart is empty.')
      setLoading(false)
      return
    }

    // Check if user is logged in
    if (!user || !user.id) {
      setError('Please login to place an order.')
      setLoading(false)
      return
    }

    // Check if shipping info exists (check both Redux and sessionStorage)
    if (!shipping_info || !shipping_info.street) {
      setError('Shipping information is missing. Please go back to checkout.')
      setLoading(false)
      return
    }

    // ✅ FIXED: Send shipping fields at ROOT LEVEL (not nested)
    const order = {
      orderItems: cart_items.map(item => ({
        product: item.product || item._id,
        name: item.name || item.product_name,
        price: item.price || item.product_price,
        quantity: item.quantity || 1,
        image: item.image || item.product_image
      })),
      user: user.id,
      total: parseFloat(total) || 0,
      // ✅ THESE MUST BE AT ROOT LEVEL - NOT NESTED
      street: shipping_info.street,
      alternate_street: shipping_info.alternate_street || '',
      city: shipping_info.city,
      state: shipping_info.state,
      postal_code: shipping_info.postal_code,
      country: shipping_info.country,
      phone: shipping_info.phone
    }
    
    console.log('📦 Order being placed (FIXED):', order)
    
    placeOrder(order)
      .then(data => {
        console.log('📦 Order response:', data)
        if (data.error) {
          setError(data.error)
          setLoading(false)
        } else {
          setOrderData(data)
          dispatch(clearcart())
          sessionStorage.removeItem('amount')
          // Don't remove shippingInfo immediately so it can be displayed
          setLoading(false)
        }
      })
      .catch(error => {
        console.log(error)
        setError('Failed to place order. Please try again.')
        setLoading(false)
      })
  }, [])

  const orderNumber = Math.floor(Math.random() * 1000000).toString().padStart(6, '0')

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4 flex items-center justify-center">
      <div className="max-w-2xl w-full mx-auto">
        
        {/* Loading State */}
        {loading && (
          <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-200/30 rounded-full translate-x-20 -translate-y-20"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200/30 rounded-full -translate-x-20 translate-y-20"></div>
            
            <div className="relative z-10">
              <div className="inline-block">
                <div className="w-20 h-20 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-700 mt-4">Processing your order...</h3>
              <p className="text-gray-500 text-sm mt-2">Please wait while we confirm your payment</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-red-200 p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-red-200/30 rounded-full translate-x-20 -translate-y-20"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-200/30 rounded-full -translate-x-20 translate-y-20"></div>
            
            <div className="relative z-10">
              <div className="text-6xl mb-4">❌</div>
              <h3 className="text-2xl font-bold text-red-600">Payment Failed</h3>
              <p className="text-gray-600 mt-2">{error}</p>
              <div className="flex flex-col sm:flex-row gap-3 mt-6 justify-center">
                <button 
                  onClick={() => window.location.reload()}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 px-6 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  Try Again
                </button>
                <Link to="/checkout">
                  <button className="bg-white text-gray-700 font-bold py-3 px-6 rounded-xl border-2 border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-300">
                    Back to Checkout
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Success State */}
        {!loading && !error && orderData && (
          <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-green-200 p-8 md:p-10 relative overflow-hidden animate-fadeIn">
            
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-green-200/30 rounded-full translate-x-20 -translate-y-20"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-200/30 rounded-full -translate-x-20 translate-y-20"></div>
            
            {/* Success Icon */}
            <div className="relative z-10 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl animate-bounce">
                <span className="text-4xl text-white">✓</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">
                Order Complete! 🎉
              </h1>
              
              <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mx-auto mb-4"></div>
              
              <p className="text-gray-600 text-lg">
                Thank you for your purchase!
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Your order has been placed successfully
              </p>
            </div>

            {/* Order Details Card */}
            <div className="relative z-10 mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Order Number</p>
                  <p className="text-lg font-bold text-indigo-600">#{orderNumber}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Amount</p>
                  <p className="text-lg font-bold text-gray-800">Rs. {total}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Items</p>
                  <p className="text-lg font-bold text-gray-800">{cart_items.length}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Status</p>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    Confirmed
                  </span>
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="relative z-10 mt-6">
              <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                <span>📦</span> Shipping Details
              </h3>
              <div className="bg-white rounded-xl shadow-md p-5 border border-gray-200">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Delivery Address</p>
                    <p className="text-sm font-semibold text-gray-900 mt-1">{shipping_info?.street || 'N/A'}</p>
                    {shipping_info?.alternate_street && (
                      <p className="text-sm text-gray-700">{shipping_info.alternate_street}</p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                    <span className="text-gray-800"><span className="text-gray-500 font-medium">City:</span> {shipping_info?.city || 'N/A'}</span>
                    <span className="text-gray-800"><span className="text-gray-500 font-medium">State:</span> {shipping_info?.state || 'N/A'}</span>
                    <span className="text-gray-800"><span className="text-gray-500 font-medium">Postal:</span> {shipping_info?.postal_code || 'N/A'}</span>
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm pt-2 border-t border-gray-100">
                    <span className="text-gray-800"><span className="text-gray-500 font-medium">Country:</span> {shipping_info?.country || 'N/A'}</span>
                    <span className="text-gray-800">📱 {shipping_info?.phone || 'N/A'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="relative z-10 mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/" className="flex-1">
                <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 px-6 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                  🏠 Continue Shopping
                </button>
              </Link>
              <Link to="/orders" className="flex-1">
                <button className="w-full bg-white text-gray-700 font-bold py-3 px-6 rounded-2xl border-2 border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-300">
                  📋 View Orders
                </button>
              </Link>
            </div>

            {/* Confirmation Message */}
            <div className="relative z-10 mt-6 text-center">
              <p className="text-xs text-gray-400">
                A confirmation email has been sent to your registered email address.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PaymentComplete
