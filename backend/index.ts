import {env} from './env.js'; // must stay first — loads .env and aborts on a missing/invalid variable
                              // before config.ts opens the PostgreSQL pool
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import router from './routes/index.js';
import {errorMiddleware} from './middlewares/errorMiddleware.js';
import {db} from './config.js';

const app = express();

// Needed for req.ip (and so the rate limiter) to be the visitor's address, not the proxy's.
app.set('trust proxy', env.trustProxy);

app.use(helmet());
app.use(cors({origin: env.clientUrls}));
// A reservation is a few hundred bytes — the small limit keeps junk payloads out early.
app.use(express.json({limit: '10kb'}));

app.use('/api', router);

app.use(errorMiddleware);

const start = async () => {
    try {
        await db.query('SELECT 1');
        console.log('Database connected');

        app.listen(env.port, () => {
            console.log(`Server started on port ${env.port}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

start();
