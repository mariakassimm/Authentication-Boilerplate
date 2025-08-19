const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectDB = require('./config/database');

dotenv.config({ path: './.env' });

connectDB();

const auth = require('./routes/auth');
const users = require('./routes/users');

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors());

app.use('/api/v1/auth', auth);
app.use('/api/v1/users', users);

const errorHandler = require('./middleware/error');
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(
  PORT,
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);

process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  server.close(() => process.exit(1));
});
