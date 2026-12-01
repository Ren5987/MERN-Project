import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { MyThemeContext } from '../App'
import { keepLoggedIn, login } from '../api/userAPI'

const Login = () => {
    let theme = useContext(MyThemeContext)
    let [email, setEmail] = useState('')
    let [password, setPassword] = useState('')
    let [loading, setLoading] = useState(false)
    let [error, setError] = useState('')

    const handleLogin = async (e) => {
        e.preventDefault()
        
        if (!email || !password) {
            setError('Please fill in all fields')
            return
        }
        
        if (!email.includes('@') || !email.includes('.')) {
            setError('Please enter a valid email address')
            return
        }
        
        if (password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }

        setLoading(true)
        setError('')

        try {
            const data = await login(email, password)
            
            if (data.error) {
                setError(data.error)
                setLoading(false)
            } else {
                keepLoggedIn(data)
                setLoading(false)
                if (data.role === 1) {
                    window.location.href = '/admin/dashboard'
                } else {
                    window.location.href = '/'
                }
            }
        } catch (err) {
            setError('Network error. Please try again.')
            setLoading(false)
        }
    }

    return (
        <div className={`min-h-screen ${
            theme === 'LIGHT' 
                ? 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50' 
                : 'bg-gradient-to-br from-gray-900 via-indigo-950 to-purple-950'
        } py-8 px-4 flex items-center justify-center`}>
            
            <div className="w-full max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
                    
                    {/* Left Side - Welcome Section */}
                    <div className="lg:w-1/2 order-2 lg:order-1">
                        <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/50 shadow-2xl">
                            <div className="mb-6">
                                <span className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                                    <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                                    Welcome Back!
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-black text-gray-800 dark:text-white leading-tight mb-4">
                                Ready to{' '}
                                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    Shop?
                                </span>
                            </h1>

                            <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
                                Your favorite products are waiting. Sign in and continue your shopping journey.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-0.5 text-white text-xs font-bold">
                                        ✓
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 dark:text-white">Secure Shopping</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">256-bit encrypted transactions</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 mt-0.5 text-white text-xs font-bold">
                                        ✓
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 dark:text-white">Fast Delivery</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Get your orders in 2-3 business days</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-indigo-500 flex items-center justify-center flex-shrink-0 mt-0.5 text-white text-xs font-bold">
                                        ✓
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 dark:text-white">Easy Returns</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">30-day hassle-free returns</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                                <div className="text-center">
                                    <p className="text-2xl font-black text-indigo-600">5K+</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Happy Customers</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl font-black text-purple-600">1.2K+</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Products</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl font-black text-pink-600">98%</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Satisfaction</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Login Form */}
                    <div className="lg:w-1/2 order-1 lg:order-2">
                        <div className="bg-white backdrop-blur-xl shadow-2xl rounded-3xl border border-white/50 p-8 md:p-10">
                            
                            <div className="text-center mb-8">
                                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg text-white text-3xl">
                                    🔐
                                </div>
                                <h2 className="text-2xl font-black text-gray-800">Sign In</h2>
                                <p className="text-gray-500 text-sm mt-1">Welcome back! Please enter your details.</p>
                            </div>

                            {error && (
                                <div className="mb-4 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                                    <p className="text-red-700 font-semibold text-sm text-center">{error}</p>
                                </div>
                            )}

                            <form onSubmit={handleLogin} className="space-y-5">
                                <div>
                                    <label className="text-sm font-bold text-gray-700 block mb-2">
                                        Email Address
                                    </label>
                                    <input 
                                        type="email" 
                                        className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 outline-none bg-white text-gray-800 placeholder-gray-400
                                            ${error && !email ? 'border-red-400' : 'border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200'}`}
                                        placeholder="your@email.com"
                                        value={email}
                                        onChange={e => {
                                            setEmail(e.target.value)
                                            setError('')
                                        }}
                                        required
                                        disabled={loading}
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-gray-700 block mb-2">
                                        Password
                                    </label>
                                    <input 
                                        type="password" 
                                        className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 outline-none bg-white text-gray-800 placeholder-gray-400
                                            ${error && !password ? 'border-red-400' : 'border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200'}`}
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={e => {
                                            setPassword(e.target.value)
                                            setError('')
                                        }}
                                        required
                                        disabled={loading}
                                    />
                                </div>

                                <div className="flex items-center justify-between">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-indigo-600" />
                                        <span className="text-sm text-gray-600">Remember me</span>
                                    </label>
                                    <Link to="/forgot-password" className="text-sm font-semibold text-indigo-600 hover:text-purple-600 transition-colors">
                                        Forgot password?
                                    </Link>
                                </div>

                                <button 
                                    type="submit"
                                    disabled={loading}
                                    className={`w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold py-3.5 rounded-2xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 text-lg
                                        ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {loading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                            Signing in...
                                        </span>
                                    ) : (
                                        <span>Sign In</span>
                                    )}
                                </button>

                                <div className="text-center">
                                    <p className="text-sm text-gray-600">
                                        Don't have an account?{' '}
                                        <Link to='/register' className="font-bold text-indigo-600 hover:text-purple-600 hover:underline transition-colors">
                                            Create one now
                                        </Link>
                                    </p>
                                </div>
                            </form>

                            <div className="mt-4 text-center">
                                <p className="text-xs text-gray-400">🔒 Your information is secure and encrypted</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login