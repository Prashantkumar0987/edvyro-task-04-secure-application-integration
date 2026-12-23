
'use strict';

const express = require('express');
const cors = require('cors');
const path = require('node:path');

const { createInternshipRouter } = require('../routes/internships');
const { securityHeaders } = require('./security');
const { applicationsRouter } = require('./applications');

function createApp(db, options = {}) {
    const app = express();

    app.disable('x-powered-by');

    // Security and middleware
    app.use(securityHeaders());
    app.use(cors());
    app.use(express.json({ limit: '20kb' }));

    // Serve frontend files
    app.use(express.static(path.join(__dirname, '..', 'public')));

    // Existing Task-2 internship routes
    app.use('/api/internships', createInternshipRouter(db));

    // Task-3 application route
    app.use(
        applicationsRouter(db, {
            limit: options.applyLimit
        })
    );

    // Health check
    app.get('/api/health', (req, res) => {
        try {
            db.prepare('SELECT 1').get();

            res.status(200).json({
                success: true,
                message: 'API and database are working!'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Database connection failed'
            });
        }
    });

    return app;
}

module.exports = { createApp };
