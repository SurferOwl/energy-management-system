import dotenv from 'dotenv';
import { createServer } from './config/server/create.js';
import { run } from './config/server/run.js';

dotenv.config();

(async () => {
    try {
        const app = await createServer();

        if (app) {
            await run(app, Number(process.env.PORT));
        }
    } catch (error) {
        console.log(`${error}`);
    }
})();


