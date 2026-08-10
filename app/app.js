import express from 'express';
import morgan from 'morgan';
import NotesDAO from './dao/notes.dao.js';
import NotesService from './service/notes.service.js';
import { createNotesController } from './controllers/notes.controller.js';
import { createNotesRouter } from './routes/notes.routes.js';

/**
 * Build and configure the Express application.
 *
 * @param {object} [dependencies]
 * @param {import('./service/notes.service.js').default} [dependencies.notesService]
 * @returns {import('express').Express}
 */
export const createApp = ({ notesService } = {}) => {
    const app = express();

    app.use(morgan('dev'));
    app.use(express.json());

    const service = notesService || new NotesService(new NotesDAO());
    const notesController = createNotesController(service);

    app.get('/health', (_req, res) => {
        res.status(200).json({ status: 'ok' });
    });

    app.use('/api/notes', createNotesRouter(notesController));

    app.use((req, res) => {
        res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
    });

    app.use((err, _req, res, _next) => {
        const statusCode = err.statusCode || 500;

        res.status(statusCode).json({
            message: err.message || 'Internal Server Error'
        });
    });

    return app;
};
