// list of expenses in a month
const expenses = [
    {id: 1, amount: 10000, category: 'food'},
    {id: 2, amount: 40000, category: 'transport'}
]

// create new expenses
export const createExpense =  (req, res) => {
    try {
        // accepts expenses data from the request body
        const { amount, category } = req.body

        // ensures that user fills in all fields
        if ( !amount || !category) {
            res.status(400).json({Error: 'All fields are required'})
        }
        
        const newExpense = { id: expenses.length + 1 ,amount, category }

        // add the new expenses to the list using the .push method
        expenses.push(newExpense)
        res.status(201).json(newExpense)
    } catch (error) {
        res.status(500).json({
        error: 'internal server error.'
    }) 
    }
}

// retrieves the expenses list
export const getExpense = (req, res) => {
    try {
        res.status(200).json(expenses)
    } catch (error) {
        res.status(500).json({
        error: 'internal server error.'
    }) 
    }
}