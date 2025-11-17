import express from 'express';
import cousinesRouter from './routes/cousines.js';
import restaurantsRouter from './routes/restaurants.js';
import { errorHandler } from './middlewares/errorHandler.js';

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());

app.use("/restaurants", restaurantsRouter);
app.use("/cousines", cousinesRouter);

app.use(errorHandler);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}).on('error', (err) => {
  console.error('Error starting server:', err);
});
