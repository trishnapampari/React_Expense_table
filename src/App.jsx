import { useState } from 'react'
import './App.css'
import Expense from './components/Expense'
import ExpenseTable from './components/ExpenseTable'
import expensedata from './ExpenseData'
import { UseLocalStorage } from './hooks/useLocalStorage'


function App() {
    const [expenses,setExpenses]=UseLocalStorage('expenses',expensedata);


  return (
    <>
      <main>
      <h1>Track Your Expense</h1>
      <div className="expense-tracker">
       <Expense setExpenses={setExpenses}/>
        {/* <ExpenseUseRef setExpenses={setExpenses}/> */}
        <ExpenseTable expenses={expenses} setExpenses={setExpenses}/>
        <div className="context-menu">
            <div>Edit</div>
            <div>Delete</div>
        </div>
      </div>
    </main>
    </>
  )
}

export default App
