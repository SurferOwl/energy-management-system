import dotenv from 'dotenv';
import { createServer } from './config/server/create.js';
import { run } from './config/server/run.js';
import { startLoadBalancer } from './config/load-balancer.js';

dotenv.config();

(async () => {
    try {

        const app = await createServer();

        if (app) {
            await run(app, Number(process.env.PORT));
            startLoadBalancer().catch((err) => {
                console.error("Failed to start load balancer:", err);
                process.exit(1);
            });

        }

    } catch (error) {
        console.log(`${error}`);
    }
})();


