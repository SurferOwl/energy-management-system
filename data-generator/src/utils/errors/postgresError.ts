export class PostgresError extends Error {
    public statusCode: number;

    constructor(message: string) {
        super(message);
        this.name = 'PostgresError';
        this.statusCode = 500;
    }

}

