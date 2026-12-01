import React, { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { 
  Elements, 
  PaymentElement, 
  useStripe, 
  useElements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement
} from "@stripe/react-stripe-js";
import { API } from "../constants";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

const stripePromise = loadStripe("pk_test_51SrGLHDtC94VzxdHJoIASyVFpgK2zKlH7A5ozaPk3K4LJTOkN2Sg7YbH53xBqd79rfDsPJTE18UV8KnoxOakBJmO00UyNgdw4H");

// Payment Form Component using PaymentElement
const PaymentForm = ({ clientSecret }) => {
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate();
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const total = useSelector(store => 
        store.cart.cart_items.reduce(
            (sum, item) => sum + Number(item.product_price || item.price) * Number(item.quantity), 
            0
        )
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        if (!stripe || !elements) {
            setError("Stripe not loaded. Please try again.");
            setLoading(false);
            return;
        }

        try {
            const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
                elements,
                confirmParams: {
                    return_url: `${window.location.origin}/payment-complete`,
                    payment_method_data: {
                        billing_details: {
                            name: "Customer Name",
                        },
                    },
                },
                redirect: 'if_required',
            });

            if (confirmError) {
                console.error('Confirm error:', confirmError);
                setError(confirmError.message);
                setLoading(false);
                return;
            }

            if (paymentIntent && paymentIntent.status === 'succeeded') {
                setSuccess(true);
                // Store payment info in sessionStorage for PaymentComplete
                sessionStorage.setItem('paymentIntentId', paymentIntent.id);
                sessionStorage.setItem('paymentStatus', 'succeeded');
                
                setTimeout(() => {
                    navigate('/payment-complete');
                }, 1500);
            }

        } catch (err) {
            console.error('Payment error:', err);
            setError('Failed to process payment. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200 focus-within:border-indigo-400 transition-colors">
                <PaymentElement />
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                    ❌ {error}
                </div>
            )}

            {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl animate-pulse">
                    ✅ Payment successful! Redirecting...
                </div>
            )}

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-100">
                <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Total Amount:</span>
                    <span className="text-2xl font-bold text-indigo-600">Rs. {total}</span>
                </div>
            </div>

            <button
                type="submit"
                disabled={!stripe || loading || success}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-6 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                    </span>
                ) : (
                    `Pay Rs. ${total}`
                )}
            </button>

            <p className="text-xs text-center text-gray-400">
                🔒 Your payment is secure and encrypted
            </p>
        </form>
    );
};

// Alternative Payment Form with individual card elements
const PaymentFormWithCard = ({ clientSecret }) => {
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate();
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const total = useSelector(store => 
        store.cart.cart_items.reduce(
            (sum, item) => sum + Number(item.product_price || item.price) * Number(item.quantity), 
            0
        )
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        if (!stripe || !elements) {
            setError("Stripe not loaded. Please try again.");
            setLoading(false);
            return;
        }

        const cardNumberElement = elements.getElement(CardNumberElement);
        const cardExpiryElement = elements.getElement(CardExpiryElement);
        const cardCvcElement = elements.getElement(CardCvcElement);

        try {
            const { error: paymentMethodError, paymentMethod } = await stripe.createPaymentMethod({
                type: 'card',
                card: cardNumberElement,
                billing_details: {
                    name: "Customer Name",
                },
            });

            if (paymentMethodError) {
                setError(paymentMethodError.message);
                setLoading(false);
                return;
            }

            const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
                elements,
                confirmParams: {
                    return_url: `${window.location.origin}/payment-complete`,
                    payment_method: paymentMethod.id,
                },
                redirect: 'if_required',
            });

            if (confirmError) {
                console.error('Confirm error:', confirmError);
                setError(confirmError.message);
                setLoading(false);
                return;
            }

            if (paymentIntent && paymentIntent.status === 'succeeded') {
                setSuccess(true);
                sessionStorage.setItem('paymentIntentId', paymentIntent.id);
                sessionStorage.setItem('paymentStatus', 'succeeded');
                
                setTimeout(() => {
                    navigate('/payment-complete');
                }, 1500);
            }

        } catch (err) {
            console.error('Payment error:', err);
            setError('Failed to process payment. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const cardElementOptions = {
        style: {
            base: {
                fontSize: '16px',
                color: '#1a1a1a',
                '::placeholder': {
                    color: '#aab7c4',
                },
                iconColor: '#4f46e5',
            },
            invalid: {
                color: '#dc2626',
                iconColor: '#dc2626',
            },
        },
        hidePostalCode: true,
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200 space-y-4">
                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Card Number</label>
                    <div className="border border-gray-300 rounded-lg p-3">
                        <CardNumberElement options={cardElementOptions} />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Expiry Date</label>
                        <div className="border border-gray-300 rounded-lg p-3">
                            <CardExpiryElement options={cardElementOptions} />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">CVC</label>
                        <div className="border border-gray-300 rounded-lg p-3">
                            <CardCvcElement options={cardElementOptions} />
                        </div>
                    </div>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                    ❌ {error}
                </div>
            )}

            {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl animate-pulse">
                    ✅ Payment successful! Redirecting...
                </div>
            )}

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-100">
                <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Total Amount:</span>
                    <span className="text-2xl font-bold text-indigo-600">Rs. {total}</span>
                </div>
            </div>

            <button
                type="submit"
                disabled={!stripe || loading || success}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-6 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                    </span>
                ) : (
                    `Pay Rs. ${total}`
                )}
            </button>
        </form>
    );
};

export default function Payment() {
    const [clientSecret, setClientSecret] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const total = sessionStorage.getItem('amount') || 1000;
    const [useCardElement, setUseCardElement] = useState(false);

    useEffect(() => {
        const fetchPaymentIntent = async () => {
            try {
                console.log('🔍 API URL:', API);
                console.log('🔍 Full Payment URL:', `${API}/payment/processpayment`);
                
                const response = await fetch(`${API}/payment/processpayment`, {
                    method: "POST",
                    headers: { 
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({ 
                        amount: parseInt(total),
                        currency: "npr"
                    }),
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || 'Failed to process payment');
                }

                const data = await response.json();
                console.log('✅ Payment response:', data);
                
                if (data.success && data.clientSecret) {
                    setClientSecret(data.clientSecret);
                } else {
                    throw new Error(data.error || 'Invalid response from server');
                }
            } catch (err) {
                console.error('❌ Payment initialization error:', err);
                setError(err.message || 'Failed to initialize payment. Please check if backend is running.');
            } finally {
                setLoading(false);
            }
        };

        fetchPaymentIntent();
    }, []);

    const appearance = {
        theme: 'stripe',
        variables: {
            colorPrimary: '#4f46e5',
            colorBackground: '#ffffff',
            colorText: '#1a1a1a',
            colorDanger: '#dc2626',
            fontFamily: 'Inter, system-ui, sans-serif',
            borderRadius: '12px',
        },
    };
    
    const options = {
        clientSecret,
        appearance,
        loader: 'auto',
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        💳 Payment
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mx-auto mt-3"></div>
                    <p className="text-gray-600 mt-3 font-medium">
                        Complete your payment securely
                    </p>
                </div>

                {loading && (
                    <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-8 md:p-12 text-center relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="inline-block">
                                <div className="w-20 h-20 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-700 mt-4">Preparing your payment...</h3>
                            <p className="text-gray-500 text-sm mt-2">Please wait while we secure your transaction</p>
                        </div>
                    </div>
                )}

                {error && !loading && (
                    <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-red-200 p-8 md:p-12 text-center">
                        <div className="text-6xl mb-4">⚠️</div>
                        <h3 className="text-xl font-bold text-red-600">Payment Error</h3>
                        <p className="text-gray-600 mt-2">{error}</p>
                        <button 
                            onClick={() => window.location.reload()}
                            className="mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-2 px-6 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                        >
                            Try Again
                        </button>
                        <button 
                            onClick={() => setUseCardElement(!useCardElement)}
                            className="mt-2 ml-2 bg-gray-200 text-gray-700 font-bold py-2 px-6 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                        >
                            {useCardElement ? 'Use Payment Element' : 'Use Card Element'}
                        </button>
                    </div>
                )}

                {clientSecret && !loading && !error && (
                    <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-6 md:p-8 relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-xl">
                                    💳
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">Secure Payment</h2>
                                    <p className="text-sm text-gray-500">Enter your card details below</p>
                                </div>
                                <div className="ml-auto flex items-center gap-2">
                                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                        🔒 Secure
                                    </span>
                                    <button 
                                        onClick={() => setUseCardElement(!useCardElement)}
                                        className="text-xs text-indigo-600 hover:text-indigo-800 font-medium px-3 py-1 rounded-lg border border-indigo-200 hover:bg-indigo-50 transition-colors"
                                    >
                                        {useCardElement ? 'Switch to Payment Element' : 'Switch to Card Element'}
                                    </button>
                                </div>
                            </div>

                            <Elements stripe={stripePromise} options={options}>
                                {useCardElement ? (
                                    <PaymentFormWithCard clientSecret={clientSecret} />
                                ) : (
                                    <PaymentForm clientSecret={clientSecret} />
                                )}
                            </Elements>

                            <div className="mt-6 pt-4 border-t border-gray-200">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs text-gray-400">🔒 256-bit encryption</span>
                                        <span className="text-xs text-gray-400">✓ PCI compliant</span>
                                        <span className="text-xs text-gray-400">✓ Secure checkout</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-400">Powered by</span>
                                        <span className="text-sm font-bold text-indigo-600">Stripe</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-indigo-100 p-4 text-center hover:shadow-lg transition-shadow">
                        <span className="text-2xl block mb-2">🔒</span>
                        <h4 className="text-xs font-bold text-gray-700 uppercase">Secure</h4>
                        <p className="text-xs text-gray-500 mt-1">Encrypted transaction</p>
                    </div>
                    <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-indigo-100 p-4 text-center hover:shadow-lg transition-shadow">
                        <span className="text-2xl block mb-2">⚡</span>
                        <h4 className="text-xs font-bold text-gray-700 uppercase">Fast</h4>
                        <p className="text-xs text-gray-500 mt-1">Instant processing</p>
                    </div>
                    <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-indigo-100 p-4 text-center hover:shadow-lg transition-shadow">
                        <span className="text-2xl block mb-2">🛡️</span>
                        <h4 className="text-xs font-bold text-gray-700 uppercase">Safe</h4>
                        <p className="text-xs text-gray-500 mt-1">Fraud protection</p>
                    </div>
                </div>
            </div>
        </div>
    );
}