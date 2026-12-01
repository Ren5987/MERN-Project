import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { register } from '../api/userAPI'

const Register = () => {
    let [username, setUsername] = useState('')
    let [email, setEmail] = useState('')
    let [password, setPassword] = useState('')
    let [loading, setLoading] = useState(false)
    let [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        
        if (!username || !email || !password) {
            setError('Please fill in all fields')
            return
        }
        
        if (password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }
        
        setLoading(true)
        setError('')
        
        register(username, email, password)
            .then(data => {
                if (data.error) {
                    setError(data.error)
                    setLoading(false)
                } else {
                    alert(data.message)
                    setUsername('')
                    setEmail('')
                    setPassword('')
                    setLoading(false)
                }
            })
            .catch(() => {
                setError('Registration failed. Please try again.')
                setLoading(false)
            })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4 flex items-center justify-center">
            <div className="w-full max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                    
                    {/* Left Side - Welcome Section */}
                    <div className="lg:w-1/2 order-2 lg:order-1">
                        <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/50 shadow-2xl">
                            <div className="mb-6">
                                <span className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                                    <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                                    Join Us Today!
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-black text-gray-800 leading-tight mb-4">
                                Create Your{' '}
                                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    Account
                                </span>
                            </h1>

                            <p className="text-gray-600 text-lg mb-8">
                                Join our community and start shopping with exclusive deals, personalized recommendations, and a seamless shopping experience.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-0.5 text-white text-xs font-bold">
                                        ✓
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800">Exclusive Deals</h3>
                                        <p className="text-sm text-gray-500">Access member-only discounts and offers</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 mt-0.5 text-white text-xs font-bold">
                                        ✓
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800">Fast Delivery</h3>
                                        <p className="text-sm text-gray-500">Get your orders delivered quickly</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-indigo-500 flex items-center justify-center flex-shrink-0 mt-0.5 text-white text-xs font-bold">
                                        ✓
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800">Secure Shopping</h3>
                                        <p className="text-sm text-gray-500">Your data is safe with us</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-200">
                                <div className="text-center">
                                    <p className="text-2xl font-black text-indigo-600">5K+</p>
                                    <p className="text-xs text-gray-500">Members</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl font-black text-purple-600">1.2K+</p>
                                    <p className="text-xs text-gray-500">Products</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl font-black text-pink-600">98%</p>
                                    <p className="text-xs text-gray-500">Satisfaction</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Register Form */}
                    <div className="lg:w-1/2 order-1 lg:order-2">
                        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl border border-white/50 p-8 md:p-10 relative overflow-hidden">
                            
                            {/* Decorative Elements */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200/30 rounded-full translate-x-16 -translate-y-16"></div>
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-200/30 rounded-full -translate-x-16 translate-y-16"></div>
                            
                            <div className="relative z-10">
                                <div className="text-center mb-8">
                                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg text-white text-3xl">
                                        ✨
                                    </div>
                                    <h2 className="text-2xl font-black text-gray-800">Create Account</h2>
                                    <p className="text-gray-500 text-sm mt-1">Join us and start shopping today</p>
                                </div>

                                {error && (
                                    <div className="mb-4 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                                        <p className="text-red-700 font-semibold text-sm text-center">{error}</p>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="text-sm font-bold text-gray-700 block mb-2">
                                            Username
                                        </label>
                                        <input 
                                            type="text" 
                                            className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 outline-none bg-white/50 text-gray-800
                                                ${error && !username ? 'border-red-400' : 'border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200'}`}
                                            placeholder="Enter username"
                                            onChange={e => setUsername(e.target.value)}
                                            value={username}
                                            required
                                            disabled={loading}
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-bold text-gray-700 block mb-2">
                                            Email Address
                                        </label>
                                        <input 
                                            type="email" 
                                            className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 outline-none bg-white/50 text-gray-800
                                                ${error && !email ? 'border-red-400' : 'border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200'}`}
                                            placeholder="your@email.com"
                                            onChange={e => setEmail(e.target.value)}
                                            value={email}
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
                                            className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 outline-none bg-white/50 text-gray-800
                                                ${error && !password ? 'border-red-400' : 'border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200'}`}
                                            placeholder="••••••••"
                                            onChange={e => setPassword(e.target.value)}
                                            value={password}
                                            required
                                            disabled={loading}
                                        />
                                        {password && password.length > 0 && password.length < 6 && (
                                            <p className="text-xs text-red-500 mt-1">Password must be at least 6 characters</p>
                                        )}
                                    </div>

                                    <div className="flex items-start gap-2 mt-2">
                                        <input type="checkbox" id="checkbox" className="w-4 h-4 mt-1 rounded border-gray-300 text-indigo-600" required />
                                        <label htmlFor="checkbox" className="text-sm text-gray-600">
                                            I accept the terms and conditions
                                        </label>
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
                                                Creating Account...
                                            </span>
                                        ) : (
                                            <span>Create Account →</span>
                                        )}
                                    </button>

                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">
                                            Already have an account?{' '}
                                            <Link to='/login' className="font-bold text-indigo-600 hover:text-purple-600 hover:underline transition-colors">
                                                Login here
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
        </div>
    )
}

export default Register