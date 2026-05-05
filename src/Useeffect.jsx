import React from 'react'
import { useState, useEffect } from 'react'

const Useeffect = () => {
    const [data, setData] = useState([]);
    const getData = async () => {
        try {
            const a = await fetch("https://dummyjson.com/products");
            const b = await a.json();
            console.log(b.products);
            setData(b.products);32
        }
        catch (error) { 
            console.log(error);
        }

    }
    useEffect(() => {
        getData();
    }, []);

    return (
        <div>
           <div>{data.map((each)=>(
            <div> 
                <img src={each.images[0]} />
                <h1>{each.title}</h1>
                <p>{each.description}</p>
            </div>
           ))}</div>

\        </div>
    )
}

export default Useeffect

