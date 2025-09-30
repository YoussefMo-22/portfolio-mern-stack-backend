require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');

const connectDB = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');

// Routes
const homeRoutes = require('./routes/home');
const aboutRoutes = require('./routes/about');
const projectRoutes = require('./routes/projects');
const skillRoutes = require('./routes/skills');
const messageRoutes = require('./routes/messages');

const app = express();

// Connect DB
connectDB();

// Middlewares
app.use(express.json());
app.use(cors({
  origin: "http://localhost:4200",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));

app.use('/uploads', cors({
  origin: "http://localhost:4200",
  methods: ["GET"],
}), express.static(path.join(__dirname, 'uploads')));


// API routes
app.use('/api/home', homeRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/contact', messageRoutes);

// error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
