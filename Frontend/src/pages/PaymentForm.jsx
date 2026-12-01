import React, { useState } from "react";
import {
  PaymentElement,
  useStripe,
  useElements
} from "@stripe/react-stripe-js";

export default function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: "http://localhost:5173/order/complete",
      },
    });
    
    if (error.type === "card_error" || error.type === "validation_error") {
      setMessage(error.message);
    } else {
      setMessage("An unexpected error occurred.");
    }

    setIsLoading(false);
  };

  const paymentElementOptions = {
    layout: "accordion"
  }

  return (
    <form id="payment-form" onSubmit={handleSubmit} className="space-y-6">
      
      {/* Payment Element */}
      <div className="bg-white/50 rounded-2xl p-6 border-2 border-indigo-100 hover:border-indigo-200 transition-all duration-300">
        <PaymentElement 
          id="payment-element" 
          options={paymentElementOptions} 
        />
      </div>

      {/* Submit Button */}
      <button 
        disabled={isLoading || !stripe || !elements} 
        id="submit"
        className={`w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-6 rounded-2xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 text-lg flex items-center justify-center gap-2
          ${(isLoading || !stripe || !elements) ? 'opacity-60 cursor-not-allowed' : ''}`}
      >
        <span id="button-text" className="flex items-center justify-center gap-2">
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            <>
              <span>💳</span>
              Pay Now
            </>
          )}
        </span>
      </button>

      {/* Message Display */}
      {message && (
        <div className={`p-4 rounded-xl border-2 ${
          message.includes('unexpected') || message.includes('error') 
            ? 'bg-red-50 border-red-200 text-red-700' 
            : 'bg-green-50 border-green-200 text-green-700'
        } animate-fadeIn`}>
          <div className="flex items-center gap-2">
            <span>{message.includes('unexpected') || message.includes('error') ? '⚠️' : '✅'}</span>
            <p className="font-semibold text-sm">{message}</p>
          </div>
        </div>
      )}

      {/* Security Note */}
      <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-4">
        <span>🔒</span>
        <span>Your payment is secure and encrypted</span>
        <span className="w-px h-4 bg-gray-300"></span>
        <span>Powered by Stripe</span>
      </div>
    </form>
  );
}