import express, { Express } from "express";
import http from "http";
import { initSocket } from "../realtime/socket.js";

export const run = async (app: Express, port: number) => {
    try {
        const httpServer = http.createServer(app);

        initSocket(httpServer);

        httpServer.listen(port, () => {
            console.log(`Server is running on port ${port}`, 'Run Server');
        });

        return httpServer;
    } catch (error) {
        console.log(`${error}`);
    }
};
