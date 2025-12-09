import React, { useContext } from 'react'
import Card from "../comp/Card";
import Loading from "../comp/Loading";
import { Link } from "react-router-dom";
import { FlagContext } from "../context/FlagContext";

function Antarctic() {
  const { region, loading } = useContext(FlagContext);
  return (
    <div className="container">
        <div className='page'>
            {loading ? (
                <Loading />           
     ):(
        region 
        .sort((a,b) => a.name.common.localeCompare(b.name.common))
        .filter((item) => item.region === "Antarctic")
        .map((item)=>(
            <Link to={`/country/${item.cca3}`} key={item.cca3}>
                <Card 
                image={item.flags.png}
                name={item.name.common}
                population={item.population}
                 />
            </Link>
        ))
     )}    
        </div>
    </div>
  )
}

export default Antarctic