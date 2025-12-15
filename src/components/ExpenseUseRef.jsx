import React, { useRef, useState } from 'react'

export default function ExpenseUseRef({setExpenses}) {

    const titleRef=useRef(null);
    const categoryRef=useRef(null);
    const amountRef=useRef(null);



   const submitHandler=(e) =>{
        e.preventDefault();
        const expenses ={
            title:titleRef.current.value,
            category:categoryRef.current.value,
            amount:amountRef.current.value,
            id:crypto.randomUUID()
        }

        console.log(expenses)

       setExpenses((prevState)=>[...prevState,expenses])
       
   }

  return (
    <div>
         <form className="expense-form" onSubmit={submitHandler}>
          <div className="input-container">
            <label htmlFor="title">Title</label>
            <input id="title" name='title' 
             ref={titleRef}/>
          </div>
          <div className="input-container">
            <label htmlFor="category">Category</label>
            <select id='category' name='category'
             ref={categoryRef}>
                  <option value="" hidden>Select category</option>
                  <option value="grocery">Grocery</option>
                  <option value="clothes">Clothes</option>
                  <option value="bills">Bills</option>
                  <option value="education">Education</option>
                  <option value="medicine">Medicine</option>
                </select>
          </div>
          <div className="input-container">
            <label htmlFor="amount">Amount</label>
            <input id="amount" name='amount'
             ref={amountRef}/>
          </div>
          <button className="add-btn">Add</button>
        </form>
    </div>
  )
}
