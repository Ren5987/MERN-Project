import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const ReduxCounter = () => {
    let count = useSelector(store => store.counterStore.count)
    let name = useSelector(store => store.personStore.name)
    let phone = useSelector(store => store.personStore.phone)

    let [nameValue, setName] = useState("")
    let [phoneValue, setPhone] = useState("")

    const dispatch = useDispatch()

    const handleIncrease = () => {
        dispatch({ type: "INCREASE" })
    }
    const handleDecrease = () => {
        dispatch({ type: "DECREASE" })
    }
    const handleReset = () => {
        dispatch({ type: "RESET" })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4 flex items-center justify-center">
            <div className="w-full max-w-4xl mx-auto">
                
                {/* Main Card */}
                <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-8 md:p-10 relative overflow-hidden">
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-200/30 rounded-full translate-x-20 -translate-y-20"></div>
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200/30 rounded-full -translate-x-20 translate-y-20"></div>
                    
                    <div className="relative z-10">
                        {/* Title */}
                        <div className="text-center mb-8">
                            <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                Redux Counter
                            </h1>
                            <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mx-auto mt-3"></div>
                            <p className="text-gray-500 mt-3">Manage your counter and user information</p>
                        </div>

                        {/* Counter Section */}
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 md:p-8 mb-8 border border-indigo-100">
                            <div className="text-center">
                                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Current Count</p>
                                <div className="text-6xl md:text-7xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent my-4">
                                    {count}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                                <button 
                                    className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-2.5 px-6 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                                    onClick={handleIncrease}
                                >
                                    Increase
                                </button>
                                <button 
                                    className="bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold py-2.5 px-6 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                                    onClick={handleDecrease}
                                >
                                    Decrease
                                </button>
                                <button 
                                    className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold py-2.5 px-6 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                                    onClick={handleReset}
                                >
                                    Reset
                                </button>
                            </div>
                        </div>

                        {/* User Information Section */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-indigo-100">
                            <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                                User Information
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div className="bg-gray-50 rounded-xl p-4 text-center">
                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Name</p>
                                    <p className="text-xl font-bold text-gray-800 mt-1">{name || 'Not set'}</p>
                                </div>
                                <div className="bg-gray-50 rounded-xl p-4 text-center">
                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Phone</p>
                                    <p className="text-xl font-bold text-gray-800 mt-1">{phone || 'Not set'}</p>
                                </div>
                            </div>

                            <hr className="border-gray-200 my-6" />

                            <div className="space-y-4">
                                {/* Name Input */}
                                <div className="flex flex-col sm:flex-row items-center gap-3">
                                    <label htmlFor="name" className="text-sm font-semibold text-gray-700 min-w-20">
                                        Name:
                                    </label>
                                    <input 
                                        type="text" 
                                        id="name" 
                                        className="flex-1 w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 text-gray-800"
                                        placeholder="Enter name"
                                        onChange={e => setName(e.target.value)}
                                    />
                                    <button 
                                        className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-2.5 px-6 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 whitespace-nowrap"
                                        onClick={() => dispatch({ type: "UPDATE_NAME", payload: nameValue })}
                                    >
                                        Update Name
                                    </button>
                                </div>

                                {/* Phone Input */}
                                <div className="flex flex-col sm:flex-row items-center gap-3">
                                    <label htmlFor="ph" className="text-sm font-semibold text-gray-700 min-w-20">
                                        Phone:
                                    </label>
                                    <input 
                                        type="text" 
                                        id="ph" 
                                        className="flex-1 w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 text-gray-800"
                                        placeholder="Enter phone"
                                        onChange={e => setPhone(e.target.value)}
                                    />
                                    <button 
                                        className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-2.5 px-6 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 whitespace-nowrap"
                                        onClick={() => dispatch({ type: "UPDATE_PHONE", payload: phoneValue })}
                                    >
                                        Update Phone
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Redux State Info */}
                        <div className="mt-6 text-center">
                            <p className="text-xs text-gray-400">
                                State managed by Redux | Count: {count} | Name: {name || '—'} | Phone: {phone || '—'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ReduxCounter