import React, { useEffect, useState } from 'react'
import { getAllOrders, updateOrder } from '../../api/orderApi'
import { Link } from 'react-router-dom'
import Swal from 'sweetalert2'

const Orders = () => {

    let [orders, setOrders] = useState([])
    let [loading, setLoading] = useState(true)
    let [refresh, setRefresh] = useState(false)

    useEffect(() => {
        setLoading(true)
        getAllOrders()
            .then(data => {
                if (data.error) {
                    console.log(data.error)
                    setLoading(false)
                }
                else {
                    setOrders(data)
                    setLoading(false)
                }
                setRefresh(false)
            })
            .catch(() => setLoading(false))
    }, [refresh])

    const handleUpdate = (id, status) => async (e) => {
        e.preventDefault()
        
        const result = await Swal.fire({
            title: 'Update Order Status?',
            text: `Are you sure you want to change status to ${status}?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, update',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#2563eb',
            cancelButtonColor: '#6b7280'
        })

        if (result.isConfirmed) {
            updateOrder(id, status)
                .then(data => {
                    if (data.error) {
                        Swal.fire('Error', data.error, 'error')
                    }
                    else {
                        Swal.fire('Success', `Order status updated to ${status}`, 'success')
                        setRefresh(true)
                    }
                })
                .catch(() => {
                    Swal.fire('Error', 'Failed to update order', 'error')
                })
        }
    }

    const getStatusColor = (status) => {
        switch(status) {
            case 'PENDING':
                return 'bg-yellow-100 text-yellow-800'
            case 'PROCESSING':
                return 'bg-blue-100 text-blue-800'
            case 'DELIVERING':
                return 'bg-purple-100 text-purple-800'
            case 'DELIVERED':
                return 'bg-green-100 text-green-800'
            case 'CANCELLED':
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent inline-block px-4 py-2 border-4 border-indigo-200 rounded-2xl shadow-lg">
                            Orders
                        </h1>
                        <p className="text-sm text-gray-500 mt-2">
                            Manage and track all customer orders
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-400 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-indigo-100">
                            {orders.length} orders
                        </span>
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-12 text-center">
                        <div className="inline-block">
                            <div className="w-12 h-12 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600"></div>
                        </div>
                        <p className="text-gray-500 mt-4">Loading orders...</p>
                    </div>
                )}

                {/* Orders Table */}
                {!loading && (
                    <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 relative overflow-hidden">
                        
                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-200/30 rounded-full translate-x-20 -translate-y-20"></div>
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200/30 rounded-full -translate-x-20 translate-y-20"></div>
                        
                        <div className="relative z-10 overflow-x-auto p-0">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-indigo-100 to-purple-100">
                                    <tr>
                                        <th className="py-3 px-4 text-left font-bold text-gray-700">S.No</th>
                                        <th className="py-3 px-4 text-left font-bold text-gray-700">Order ID</th>
                                        <th className="py-3 px-4 text-left font-bold text-gray-700">Placed By</th>
                                        <th className="py-3 px-4 text-left font-bold text-gray-700">Order Total</th>
                                        <th className="py-3 px-4 text-left font-bold text-gray-700">Status</th>
                                        <th className="py-3 px-4 text-left font-bold text-gray-700">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {orders.length > 0 ? (
                                        orders.map((order, i) => (
                                            <tr key={i} className="border-b border-gray-100 hover:bg-indigo-50/50 transition-all duration-200">
                                                <td className="py-3 px-4 font-semibold text-gray-600">{i + 1}</td>
                                                <td className="py-3 px-4">
                                                    <Link 
                                                        to={`/orders/${order._id}`}
                                                        className="font-semibold text-indigo-600 hover:text-purple-600 hover:underline transition-colors"
                                                    >
                                                        #{order._id.slice(-6)}
                                                    </Link>
                                                </td>
                                                <td className="py-3 px-4 font-semibold text-gray-800">
                                                    {order.user?.username || 'Guest'}
                                                </td>
                                                <td className="py-3 px-4 font-bold text-indigo-600">
                                                    Rs. {order.total}
                                                </td>
                                                <td className="py-3 px-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(order.order_status)}`}>
                                                        {order.order_status}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4">
                                                    <div className="flex flex-wrap gap-2">
                                                        {order.order_status !== "CANCELLED" && order.order_status !== "DELIVERED" && (
                                                            <button 
                                                                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold text-xs hover:shadow-lg hover:scale-105 transition-all duration-300"
                                                                onClick={handleUpdate(order._id, "CANCELLED")}
                                                            >
                                                                Cancel
                                                            </button>
                                                        )}
                                                        
                                                        {order.order_status === "PENDING" && (
                                                            <button 
                                                                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-xs hover:shadow-lg hover:scale-105 transition-all duration-300"
                                                                onClick={handleUpdate(order._id, "PROCESSING")}
                                                            >
                                                                Process
                                                            </button>
                                                        )}

                                                        {order.order_status === "PROCESSING" && (
                                                            <button 
                                                                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold text-xs hover:shadow-lg hover:scale-105 transition-all duration-300"
                                                                onClick={handleUpdate(order._id, "DELIVERING")}
                                                            >
                                                                Deliver
                                                            </button>
                                                        )}

                                                        {order.order_status === "DELIVERING" && (
                                                            <button 
                                                                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-xs hover:shadow-lg hover:scale-105 transition-all duration-300"
                                                                onClick={handleUpdate(order._id, "DELIVERED")}
                                                            >
                                                                Complete
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6">
                                                <div className="py-16 text-center">
                                                    <div className="text-6xl mb-4">📋</div>
                                                    <h3 className="text-xl font-bold text-gray-700">No orders found</h3>
                                                    <p className="text-gray-500 mt-2">Orders will appear here once customers make purchases</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Orders