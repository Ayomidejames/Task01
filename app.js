import express from 'express';
import { expenseRoute } from './router.js';
const app = express();
const PORT = process.env.PORT || 4000

// middleware
app.use(express.json())

app.use(expenseRoute)

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}.`)
});