import express, { Express } from "express";
import http from "http";

export const run = async (app: Express, port: number) => {
    try {
        const httpServer = http.createServer(app);

        httpServer.listen(port, () => {
            console.log(`Server is running on port ${port}`, 'Run Server');
        });

        return httpServer;
    } catch (error) {
        console.log(`${error}`);
    }
};
