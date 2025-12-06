import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import CardProd1 from "./CardProd1";
const API='https://dummyjson.com/products/category/';

const ListProd1 = () => {
    const [datos, setDatos] = useState([])
    const{category, title} = useParams()
    const URI = API + category
        const getDatos = async () =>{
            try {
              const response = await fetch(URI);
              const data = await response.json();
              //console.log(data)
              setDatos(data.products);
            } catch (error) {
              console.error(error)
            }
          };
          useEffect(()=>{
            getDatos();
          },[category]);
  return (
    <>
    <h4>{title}</h4>
    {datos.map((item,index)=>(
        <CardProd1 key={index} item={item}/>
    ))}
    
    </>
  )
}

export default ListProd1
