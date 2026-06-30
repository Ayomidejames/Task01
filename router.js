import express from "express"
import { createExpense, getExpense } from "./controller.js"
export const expenseRoute = express.Router()

expenseRoute
    .post('/addExpense', createExpense)
    .get('/getExpenses', getExpense)