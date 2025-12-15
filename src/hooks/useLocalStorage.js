import { useEffect,useState } from "react";

export function UseLocalStorage(key,initialValue){
   
    const [data,setData]= useState(initialValue)
console.log(initialValue)
    useEffect(()=>{
         const existsData= localStorage.getItem(key);
        if(existsData && existsData !== null){
            setData(JSON.parse(existsData))
        }else if (initialValue !== undefined){
            localStorage.setItem(key,JSON.stringify(initialValue))
        }
    },[])

    const updateLocalStorage=(newData)=>{

        if(typeof newData ==='function'){
           localStorage.setItem(key,JSON.stringify(newData(data)))
        }   else{
            localStorage.setItem(key,JSON.stringify(newData))
        }
       
        setData(newData)
    }

    return [data,updateLocalStorage];
}