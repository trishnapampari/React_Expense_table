import { useState } from "react"

export function UseFilter(datalist,callback){

    const [query,setQuery]= useState('');

    datalist.filter((data)=>{
    return callback(data).toLowerCase().includes(query)
  })
    return [datalist ,setQuery]
}