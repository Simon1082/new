import React from 'react'
import { useState,useEffect } from 'react'
const Useeffect2 = () => {
    const [data,setData]=useState([]);
    const getData = async()=>{
        try{
            const a = await fetch("https://dummyjson.com/recipes");
            const b = await a.json();
            console.log(b.recipes);
            setData(b.recipes);

        }
        catch(error){
            console.log(error);
        }
    }
    useEffect(() =>{
        getData();

    },[])
  return (
    <div>
      <div>{data.map((each)=>(<div>
        <h1>{each.recipes}</h1>
      </div>))}</div>
    </div>
  )
}

export default Useeffect2
