import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { API } from "../constants";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { clearcart, removeFromVart, updateCart } from "../components/Reducer/cartActions";

const Cart = () => {
    const cart_items = useSelector((store) => store.cart.cart_items);

    const subtotal = cart_items.reduce(
        (sum, item) => sum + Number(item.price) * Number(item.quantity),
        0
    );

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const proceedToCheckout = e => {
        e.preventDefault()
        sessionStorage.setItem('amount', subtotal)
        navigate('/checkout')
    }

    const update_cart = (cart_item, choice) => e => {
        e.preventDefault()
        if (choice === '-') {
            let newQty = Number(cart_item.quantity) - 1
            if (newQty <= 0) {
                Swal.fire('Attention!', 'Cannot decrease quantity. Try removing instead.', 'warning')
            }
            else {
                dispatch(updateCart({ ...cart_item, quantity: newQty }))
            }
        }
        else {
            let newQty = Number(cart_item.quantity) + 1
            console.log(cart_item, newQty)
            if (newQty > cart_item.stock) {
                Swal.fire('Attention!', 'Cannot increase quantity. Quantity exceeds stock.', 'warning')
            }
            else {
                dispatch(updateCart({ ...cart_item, quantity: newQty }))
            }
        }
    }
    const remove_form_cart = (id) => e => {
        e.preventDefault()
        dispatch(removeFromVart(id))
    }
    const clear_cart = e => {
        e.preventDefault()
        dispatch(clearcart())
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
            <div className="mx-auto max-w-7xl p-4 md:p-8">

                {/* Header */}
                <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            🛒 Shopping Cart
                        </h1>
                        <p className="text-sm text-gray-600 font-medium">
                            {cart_items.length} item{cart_items.length !== 1 ? "s" : ""} in your cart
                        </p>
                    </div>

                    <div className="stats bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-indigo-100">
                        <div className="stat py-3 px-6">
                            <div className="stat-title text-indigo-600 text-xs uppercase tracking-wider">Subtotal</div>
                            <div className="stat-value text-2xl md:text-3xl font-black text-gray-800">
                                Rs. {subtotal}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Empty state */}
                {cart_items.length === 0 ? (
                    <div className="card bg-white/80 backdrop-blur-sm shadow-xl rounded-3xl border border-indigo-100">
                        <div className="card-body items-center text-center py-16">
                            <div className="text-6xl mb-4">🛍️</div>
                            <h2 className="card-title text-2xl font-bold text-gray-700">Your cart is empty</h2>
                            <p className="text-gray-500">
                                Looks like you haven't added any items yet.
                            </p>
                            <div className="card-actions mt-4">
                                <Link to="/products">
                                    <button className="btn bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0 hover:shadow-lg hover:scale-105 transition-all duration-300 rounded-full px-8">
                                        Start Shopping
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="grid gap-6 lg:grid-cols-12">

                        {/* Cart Items */}
                        <div className="lg:col-span-8">
                            <div className="card bg-white/80 backdrop-blur-sm shadow-xl rounded-3xl border border-indigo-100 overflow-hidden">
                                <div className="card-body p-0">
                                    <div className="overflow-x-auto">
                                        <table className="table">
                                            <thead className="bg-gradient-to-r from-indigo-100 to-purple-100">
                                                <tr className="text-center text-indigo-800">
                                                    <th className="w-16 text-sm font-bold">#</th>
                                                    <th className="text-left text-sm font-bold">Product</th>
                                                    <th className="w-32 text-sm font-bold">Price</th>
                                                    <th className="w-40 text-sm font-bold">Quantity</th>
                                                    <th className="w-32 text-sm font-bold">Total</th>
                                                    <th className="w-28 text-sm font-bold">Remove</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {cart_items.map((item, i) => {
                                                    const itemTotal =
                                                        Number(item.quantity) *
                                                        Number(item.price);

                                                    return (
                                                        <tr
                                                            key={item.product}
                                                            className="align-middle hover:bg-indigo-50/50 transition-colors duration-200"
                                                        >
                                                            <td className="text-center font-bold text-indigo-400">
                                                                #{i + 1}
                                                            </td>

                                                            <td className="text-left">
                                                                <div className="flex items-center gap-4">
                                                                    <div className="avatar">
                                                                        <div className="h-20 w-20 rounded-2xl shadow-md ring-2 ring-indigo-100 hover:ring-indigo-300 transition-all duration-300">
                                                                            <img
                                                                                src={`${API}/${item.image}`}
                                                                                alt={item.name}
                                                                                className="object-cover"
                                                                            />
                                                                        </div>
                                                                    </div>

                                                                    <div className="min-w-0">
                                                                        <div className="font-bold text-gray-800 line-clamp-2 hover:text-indigo-600 transition-colors">
                                                                            {item.name}
                                                                        </div>
                                                                        <div className="text-xs text-gray-400 font-mono">
                                                                            #{item.product}
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                {/* Mobile quantity */}
                                                                <div className="mt-3 flex flex-wrap gap-2 lg:hidden">
                                                                    <span className="badge bg-indigo-100 text-indigo-700 border-0 font-semibold">
                                                                        Rs. {item.price}
                                                                    </span>

                                                                    <span className="badge bg-gray-100 text-gray-700 border-0 flex items-center gap-2">
                                                                        Qty:
                                                                        <button className="btn btn-xs bg-red-100 hover:bg-red-200 text-red-600 border-0 rounded-full w-6 h-6 p-0 flex items-center justify-center transition-all hover:scale-110" onClick={update_cart(item, '-')}>
                                                                            −
                                                                        </button>

                                                                        <span className="font-bold text-gray-800">
                                                                            {item.quantity}
                                                                        </span>

                                                                        <button className="btn btn-xs bg-green-100 hover:bg-green-200 text-green-600 border-0 rounded-full w-6 h-6 p-0 flex items-center justify-center transition-all hover:scale-110" onClick={update_cart(item, '+')}>
                                                                            +
                                                                        </button>
                                                                    </span>

                                                                    <span className="badge bg-purple-100 text-purple-700 border-0 font-semibold">
                                                                        Rs. {itemTotal}
                                                                    </span>
                                                                </div>
                                                            </td>

                                                            <td className="text-center hidden lg:table-cell font-semibold text-gray-700">
                                                                Rs. {item.price}
                                                            </td>

                                                            {/* Desktop quantity */}
                                                            <td className="text-center hidden lg:table-cell">
                                                                <div className="inline-flex items-center gap-2 justify-center bg-gray-50 rounded-full px-3 py-1 shadow-inner">
                                                                    <button className="btn btn-sm bg-red-100 hover:bg-red-200 text-red-600 border-0 rounded-full w-8 h-8 p-0 flex items-center justify-center transition-all hover:scale-110" onClick={update_cart(item, '-')}>
                                                                        −
                                                                    </button>

                                                                    <span className="font-bold text-gray-800 min-w-[2.5rem] text-center">
                                                                        {item.quantity}
                                                                    </span>

                                                                    <button className="btn btn-sm bg-green-100 hover:bg-green-200 text-green-600 border-0 rounded-full w-8 h-8 p-0 flex items-center justify-center transition-all hover:scale-110" onClick={update_cart(item, '+')}>
                                                                        +
                                                                    </button>
                                                                </div>
                                                            </td>
                                                            <td className="text-center font-extrabold text-indigo-600 hidden lg:table-cell">
                                                                Rs. {itemTotal}
                                                            </td>
                                                            <td className="text-center">
                                                                <button
                                                                    className="btn btn-sm bg-red-50 hover:bg-red-100 text-red-500 border-0 rounded-full w-10 h-10 p-0 flex items-center justify-center transition-all hover:scale-110 hover:rotate-90"
                                                                    title="Remove item"
                                                                    onClick={remove_form_cart(item.product)}
                                                                >
                                                                    ✕
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>

                                            <tfoot className="bg-gradient-to-r from-gray-50 to-indigo-50">
                                                <tr>
                                                    <td colSpan={3}>
                                                        <button className="btn bg-red-500 hover:bg-red-600 text-white border-0 rounded-full px-6 transition-all hover:scale-105 hover:shadow-lg" onClick={clear_cart}>
                                                            🗑️ Clear Cart
                                                        </button>
                                                    </td>

                                                    <td colSpan={3}>
                                                        <div className="flex items-center justify-between px-6 py-4">
                                                            <span className="font-bold text-gray-700 text-lg">
                                                                Subtotal
                                                            </span>
                                                            <span className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                                                Rs. {subtotal}
                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                            </tfoot>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-4">
                            <div className="card bg-white/80 backdrop-blur-sm shadow-xl rounded-3xl border border-indigo-100 lg:sticky lg:top-6">
                                <div className="card-body">
                                    <h2 className="card-title text-2xl font-extrabold text-gray-800">
                                        📋 Order Summary
                                    </h2>

                                    <div className="mt-4 space-y-3 text-sm">
                                        <div className="flex justify-between py-2 border-b border-gray-100">
                                            <span className="text-gray-500">Items</span>
                                            <span className="font-semibold text-gray-700">
                                                {cart_items.length} item
                                                {cart_items.length !== 1 ? "s" : ""}
                                            </span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b border-gray-100">
                                            <span className="text-gray-500">Subtotal</span>
                                            <span className="font-bold text-gray-800">
                                                Rs. {subtotal}
                                            </span>
                                        </div>
                                        <div className="divider my-3 bg-gradient-to-r from-indigo-200 to-purple-200 h-0.5" />
                                        <div className="flex justify-between py-2 text-lg">
                                            <span className="font-extrabold text-gray-800">Total</span>
                                            <span className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                                Rs. {subtotal}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="card-actions mt-6 flex-col gap-3">
                                        <button className="btn bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0 w-full rounded-full py-6 text-lg font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300" onClick={proceedToCheckout}>
                                            🚀 Proceed to Checkout
                                        </button>
                                        <Link to="/products" className="w-full">
                                            <button className="btn btn-ghost w-full rounded-full border-2 border-indigo-200 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-400 transition-all">
                                                ← Continue Shopping
                                            </button>
                                        </Link>
                                    </div>

                                    <div className="mt-4 text-xs text-gray-400 italic text-center">
                                        Taxes & shipping calculated at checkout
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Mobile bottom bar */}
                {cart_items.length > 0 && (
                    <div className="btm-nav bg-white/90 backdrop-blur-sm border-t border-indigo-100 lg:hidden">
                        <button className="active bg-gradient-to-r from-indigo-600 to-purple-600 text-white" onClick={proceedToCheckout}>
                            <span className="btm-nav-label font-bold text-lg">
                                Total: Rs. {subtotal}
                            </span>
                        </button>
                        <button className="text-indigo-600 font-semibold" onClick={proceedToCheckout}>
                            <span className="btm-nav-label">Checkout →</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;