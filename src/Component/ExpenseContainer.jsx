import React, { useState , useEffect} from 'react'
import Form from './Form'
import {v4 as uid} from 'uuid'
import History from './History'
import BalanceContainer from './BalanceContainer'

function ExpenseContainer() {
       
  const[expense,setExpense]=useState([])

  async function addExpense(title,amount) {
    const newExpense = await fetch("https://expensetracker-2-svz6.onrender.com/post",{
      method : "post",
      headers : {"Content-type":"application/json"},
      body:JSON.stringify({title,amount})
    })
    const data = await newExpense.json()
    console.log(data)
  }
  // function addExpense(title , amount){
  //     setExpense([...expense,{id: uid(), title,amount}])
  //     console.log(expense);
  // }
      // function deleteExpense(id){
      //   setExpense(expense.filter((item)=>item.id !=id))
      // }
      async function deleteExpense(id) {
        await fetch(`https://expensetracker-2-svz6.onrender.com/delete/${id}`,{
          method:"DELETE"
        })
        getExpenses();
      }

 async function getExpenses(){
  const response = await fetch('https://expensetracker-2-svz6.onrender.com/get')
  const data = await response.json();
  console.log(data.Expenses)
  setExpense(data.Expenses)
}

useEffect(()=>{
  getExpenses();
},[])

  
  return (
    <div className='expense-container'>
      <BalanceContainer expense= {expense}/>
       <Form addExpense={addExpense}/>
       <History expense ={expense}   deleteExpense={deleteExpense}/>
        </div>
  )
}

export default ExpenseContainer