import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { verifyEmail } from '../api/userAPI'

const EmailVerification = () => {
    let params = useParams()
    let token = params.token
    let [message, setMessage] = useState('')
    let [error, setError] = useState('')

    useEffect(() => {
        verifyEmail(token)
            .then((data) => {
                if (data.error) {
                    setError(data.error)
                }
                else {
                    setMessage(data.message)
                }
            })
    }, [token])

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                
                {/* Card Container */}
                <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-8 md:p-10 text-center relative overflow-hidden">
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-200/30 rounded-full -translate-x-16 -translate-y-16"></div>
                    <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-200/30 rounded-full translate-x-20 translate-y-20"></div>
                    <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-200/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>

                    {/* Content */}
                    <div className="relative z-10">
                        {/* Icon */}
                        <div className="text-6xl mb-6">
                            {message ? '✅' : error ? '❌' : '⏳'}
                        </div>

                        {/* Title */}
                        <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
                            {message ? 'Email Verified!' : error ? 'Verification Failed' : 'Verifying Email...'}
                        </h1>

                        {/* Divider */}
                        <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mb-6 rounded-full"></div>

                        {/* Message */}
                        {message && (
                            <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4 mb-4 animate-fadeIn">
                                <div className="flex items-center justify-center gap-2">
                                    <span className="text-green-500 text-xl">✓</span>
                                    <p className="text-green-700 font-semibold text-base">
                                        {message}
                                    </p>
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 mb-4 animate-fadeIn">
                                <div className="flex items-center justify-center gap-2">
                                    <span className="text-red-500 text-xl">✗</span>
                                    <p className="text-red-700 font-semibold text-base">
                                        {error}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Loading State */}
                        {!message && !error && (
                            <div className="flex flex-col items-center gap-4 py-4">
                                <div className="relative">
                                    <div className="w-16 h-16 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-xs font-bold text-indigo-600 animate-pulse">...</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 font-medium animate-pulse">
                                    Please wait while we verify your email...
                                </p>
                            </div>
                        )}

                        {/* Action Buttons */}
                        {(message || error) && (
                            <div className="mt-6 space-y-3">
                                {message && (
                                    <button 
                                        onClick={() => window.location.href = '/login'}
                                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 px-6 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-0 flex items-center justify-center gap-2"
                                    >
                                        <span>🚀</span>
                                        Proceed to Login
                                    </button>
                                )}
                                
                                {error && (
                                    <button 
                                        onClick={() => window.location.href = '/resend-verification'}
                                        className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold py-3 px-6 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-0 flex items-center justify-center gap-2"
                                    >
                                        <span>🔄</span>
                                        Resend Verification Email
                                    </button>
                                )}

                                <button 
                                    onClick={() => window.location.href = '/'}
                                    className="w-full bg-white/80 backdrop-blur-sm text-gray-700 font-semibold py-3 px-6 rounded-2xl border-2 border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-300"
                                >
                                    ← Back to Home
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Additional Info */}
                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-400">
                        {message ? 'Your email has been successfully verified.' : 
                         error ? 'Please check your email and try again.' : 
                         'Verification in progress...'}
                    </p>
                    <div className="flex justify-center gap-2 mt-3">
                        <span className="text-xs text-gray-300">Need help?</span>
                        <a href="/contact" className="text-xs text-indigo-600 font-semibold hover:text-purple-600 transition-colors">
                            Contact Support
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EmailVerification