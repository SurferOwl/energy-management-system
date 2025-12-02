import dotenv from 'dotenv';
import { connectPostgresDB } from './config/db/dbConnection.js';
import { createServer } from './config/server/create.js';
import { run } from './config/server/run.js';
import { startConsumer } from './jobs/saveMeasurement.js';
import "./jobs/hourlyReading.js"
import { startConsumerForDevice } from './config/startConsumerForDevice.js';

dotenv.config();

(async () => {
    try {
        await connectPostgresDB();

        const app = await createServer();

        if (app) {
            await run(app, Number(process.env.PORT));

            startConsumer().catch((e) => {
                console.error("consumer fatal:", e);
                process.exit(1);
            });

            startConsumerForDevice().catch((e) => {
                console.error("consumer fatal:", e);
                process.exit(1);
            });

        }

    } catch (error) {
        console.log(`${error}`);
    }
})();


