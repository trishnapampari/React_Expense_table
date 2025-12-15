import React, { useState } from 'react'
import Input from './Input';
import Select from './Select';

export default function Expense({setExpenses}) {
   // 3 states for 3 input fields
    // const [title,setTitle]=useState('')
    // const [category,setCategory]=useState('')
    // const [amount,setAmount]=useState('')

    const [errors,setErrors]=useState({});

    const [formdata,setFormdata]=useState({
        title:'',
        category:'',
        amount:'',
        id:crypto.randomUUID()
    })

    const handleChange=(e) =>{
        const {name,value}=e.target // destructuring
        setFormdata((prevState)=>({
            ...prevState,
            [name]:value
            }
        ))
    }

    const validationConfig={
      title:[{required:true,message:'Please enter title'},{minLength:5,message:'Please enter min lengtg of 5 characters'}],
      category:[{required:true,message:'Please enter category'}],
      amount:[{required:true,message:'Please enter amount'}]
    }

    const validate=(formData)=>{
        const errosData={}

   Object.entries(formData).forEach(([key,value])=>{
    if (!validationConfig[key]) return; // skip keys not in validationConfig
    validationConfig[key].some((rule)=>{
      if(rule.required && !value){
        errosData[key]=rule.message;
        return true
      }
      if(rule.minLength && value.length<5){
         errosData[key]=rule.message;
         return true
      }
    })
   })
    setErrors(errosData);
    return errosData;

    }

    const options = [
  { id: 1, name: 'Grocery', value: 'grocery' },
  { id: 2, name: 'Clothes', value: 'clothes' },
  { id: 3, name: 'Bills', value: 'bills' },
   { id: 4, name: 'Education', value: 'education' },
  { id: 5, name: 'Medicine', value: 'medicine' },
];

   const submitHandler=(e) =>{
    
        e.preventDefault();

        const validateResult=validate(formdata)

if(Object.keys(validateResult).length) return
       setExpenses((prevState)=>[...prevState,formdata])
       setFormdata({
        title:'',
        category:'',
        amount:''
       })

        // Using 3 states
        //  const data={title,category,amount,id:crypto.randomUUID()}
        // setExpenses((prevState)=>[...prevState,data])
        // setTitle('')
        // setCategory('')
        // setAmount('')


    //This is by using simple javascript
    //    const formData= getFormdata(e.target)
    //     setExpenses((prevState)=>[...prevState,{...formData,id:crypto.randomUUID()}])
    //     e.target.reset();
   }

   //This is by using simple javascript
//    const getFormdata=(form)=>{
//         const data={}
//         const formData=new FormData(form)
//         for(let [key,value] of formData.entries()){
//             console.log(key +'-'+value)
//             data[key]=value;
//         }
//         return data;
//    }


  return (
    <div>
         <form className="expense-form" onSubmit={submitHandler}>
         
          <Input label='Title' id='title'  name='title' value={formdata.title} onChange={handleChange} error={errors.title}/>
          <Select label='Category' id='category'  name='category' value={formdata.category} 
          onChange={handleChange} error={errors.category} options={options} defaultOption='Select Category'/>
           <Input label='Amount' id='amount'  name='amount' value={formdata.amount} onChange={handleChange} error={errors.amount}/>
         
          <button className="add-btn">Add</button>
        </form>
    </div>
  )
}
