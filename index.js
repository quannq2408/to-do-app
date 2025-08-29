
import express from 'express';
import mongoose from 'mongoose';
import appRouter from './routes/index.js';
import logger from './middleswares/logger';
import dotenv from 'dotenv';
import cors from "cors";
dotenv.config();

const app = express();
// eslint-disable-next-line no-undef
const DATABASE_URL = process.env.DATABASE_URL || 'mongodb://localhost:27017/quan';
mongoose.connect(DATABASE_URL);
const db = mongoose.connection;
db.once('open', () => {
  console.log(`Database connection in ${DATABASE_URL}`);
});
app.use(cors());
app.use(express.json());
app.use(logger);

app.use(appRouter);

// eslint-disable-next-line no-undef
app.listen(process.env.PORT, () => console.log('server is running in port 3000, Link: http://localhost:3000/'));
