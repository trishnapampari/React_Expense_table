import React from 'react'

export default function Select({label,id,name,value,onChange,error,options,defaultOption}) {
  return (
    <div className="input-container">
            <label htmlFor="category">{label}</label>
            <select id={id} name={name} value={value}
            
             onChange={onChange}>
                {
                    defaultOption && <option value="" hidden>{defaultOption}</option>
                } 
                {
                    options.map(obj=>{
                       return  <option key={obj.id} value={obj.value}>{obj.name}</option>
                    })
                }
                </select>
                 <p className='error'>{error}</p>
          </div>
  )
}
