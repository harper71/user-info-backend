import 'dotenv/config';

const environment = {
    nodeEnv: process.env.NODE_ENV || 'development',
    port: Number(process.env.PORT || 4000),
    host: process.env.HOST || 'localhost',
    clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
    mongoUri:
        process.env.MONGODB_URI || 'mongodb://prince:Pri2599@mongodb:27017/',
    logLevel: process.env.LOG_LEVEL || 'info',
};

environment.isProduction = environment.nodeEnv === 'production';
environment.isDevelopment = environment.nodeEnv === 'development';

export default environment;
