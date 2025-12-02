import dotenv from 'dotenv';
import { createServer } from './config/server/create.js';
import { run } from './config/server/run.js';
import { startConsumer } from './config/startConsumer.js';

dotenv.config();

(async () => {
    try {

        const app = await createServer();

        if (app) {
            await run(app, Number(process.env.PORT));

            startConsumer().catch((e) => {
                console.error("consumer fatal:", e);
                process.exit(1);
            });
        }
    } catch (error) {
        console.log(`${error}`);
    }
})();


