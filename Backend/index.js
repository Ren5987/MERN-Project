const express = require('express')
require('dotenv').config()
// require('./src/database/connection')
const connectDB = require('./src/database/connection');

const morgan = require('morgan')
// cross origin resource sharing
const cors = require('cors')

const TestRoute = require('./src/routes/testRoute');
const CategoryRoute = require('./src/routes/categoryRoutes');
const ProductRoute = require('./src/routes/productRoutes');
const UserRoute = require('./src/routes/userRoute')
const OrderRoute = require('./src/routes/orderRoutes')
const PaymentRoute = require('./src/routes/paymentRouter')

const app = express();
app.use(express.json());

app.use(morgan('dev'))
// app.use(cors()) for the localhost only
// for the real deployment
const allowedOrigins = [
    process.env.FRONTEND_URL,
    "https://udiibaba.com",
    "https://www.udiibaba.com",
    "https://mern-project-by-rajesh.netlify.app",
    "http://localhost:5173",
    "http://localhost:3000"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    }
}));

const port = process.env.PORT || 5000

app.use(TestRoute)
app.use('/api/category', CategoryRoute)
app.use('/api/product', ProductRoute)
app.use('/api/user', UserRoute)
app.use('/api/order', OrderRoute)
app.use('/api/payment', PaymentRoute)  // ← FIXED: Added leading slash

app.use('/api/public/uploads', express.static('public/uploads'))

// 404 handler
app.use((req, res) => {
    console.log(`❌ Route not found: ${req.method} ${req.url}`);
    res.status(404).json({ 
        success: false, 
        error: `Route ${req.url} not found` 
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('❌ Error:', err.stack);
    res.status(500).json({ 
        success: false, 
        error: err.message || 'Internal server error' 
    });
});

// app.listen(port, () => {
//     console.log(`✅ APP STARTED SUCCESSFULLY AT ${port}`);
//     // console.log('📋 Available routes:');
//     // console.log('  POST /api/payment/processpayment');
//     // console.log('  GET  /api/payment/getstripekey');
// })

const startServer = async () => {
    try {
        // Wait until MongoDB connects
        await connectDB();

        // Start Express only after successful connection
        app.listen(port, () => {
            console.log(`✅ APP STARTED SUCCESSFULLY AT ${port}`);
        });

    } catch (error) {
        console.error("❌ SERVER STARTUP FAILED:", error.message);
        process.exit(1);
    }
};

startServer();
