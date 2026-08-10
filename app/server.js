import dotenv from 'dotenv';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';

dotenv.config();

const app = createApp();
const port = process.env.PORT || 3000;

/**
 * Connect to the database and start the HTTP server.
 *
 * @returns {Promise<void>}
 */
const startServer = async () => {
    await connectDB();

    app.listen(port, () => {
        console.log(`Server running on http://localhost:${port}`);
    });
};

/**
 * Bootstrap the Notes API service.
 */
startServer();
