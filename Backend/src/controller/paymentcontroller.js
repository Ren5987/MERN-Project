
// // This is your test secret API key.
// const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);


// exports.processPayment =  async (req, res) => {

//   // Create a PaymentIntent with the order amount and currency
//   const paymentIntent = await stripe.paymentIntents.create({
//     amount: req.body.amount * 100, 
//     currency: "npr",
//     // In the latest version of the API, specifying the `automatic_payment_methods` parameter is optional because Stripe enables its functionality by default.
//     automatic_payment_methods: {
//       enabled: true,
//     },
//   });

//   res.send({
//     clientSecret: paymentIntent.client_secret,
//   });
// };


// exports.sendStripeKey = (res, req) => {
//     res.send({stripeApiKey: process.env.STRIPE_API_KEY})
// }
// This is your test secret API key.
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.processPayment = async (req, res) => {
    try {
        console.log('📝 Payment request received:', req.body);
        
        const { amount, currency = 'npr' } = req.body;

        if (!amount) {
            return res.status(400).json({
                success: false,
                error: 'Amount is required'
            });
        }

        // Create a PaymentIntent
        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(amount * 100),
            currency: currency,
            automatic_payment_methods: {
                enabled: true,
            },
        });

        console.log('✅ PaymentIntent created:', paymentIntent.id);

        res.status(200).json({
            success: true,
            clientSecret: paymentIntent.client_secret,
            paymentIntentId: paymentIntent.id,
        });

    } catch (error) {
        console.error('❌ Payment error:', error);
        res.status(500).json({
            success: false,
            error: error.message || 'Payment processing failed'
        });
    }
};

exports.sendStripeKey = (req, res) => {
    try {
        const stripeKey = process.env.STRIPE_PUBLISHABLE_KEY;
        
        if (!stripeKey) {
            return res.status(404).json({
                success: false,
                error: 'Stripe key not configured'
            });
        }

        res.status(200).json({
            success: true,
            stripePublishableKey: stripeKey
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve Stripe key'
        });
    }
};