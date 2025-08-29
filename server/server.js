const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

// Initialize express app
const app = express();
app.use(express.json());
app.use(cors());

// Import route handlers
const authRouter = require('./src/api/routes/authRoutes.js');
 
// Register routes
app.use('/api/v1/auth', authRouter); 

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: err.message
    });
});

// Start server
const PORT = process.env.PORT || 3500;
app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});
