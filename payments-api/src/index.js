const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'payments-api',
    timestamp: new Date().toISOString()
  });
});

// Payment endpoints placeholder
app.get('/api/payments', (req, res) => {
  res.json({
    message: 'Payments API - Ready for secure payment processing',
    version: '1.0.0'
  });
});

app.listen(PORT, () => {
  console.log(`Payments API server running on port ${PORT}`);
});

module.exports = app;
