import dotenv from 'dotenv';
import { connectPostgresDB } from './config/db/dbConnection.js';
import { createServer } from './config/server/create.js';
import { run } from './config/server/run.js';

dotenv.config();

(async () => {
    try {
        await connectPostgresDB();

        const app = await createServer();

        if (app) {
            await run(app, Number(process.env.PORT));
        }
    } catch (error) {
        console.log(`${error}`);
    }
})();


