import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'
import { Base_URL } from '../data/Data';
export const FlagContext = createContext();

const FlagProvider = ({children})=> {
    const [region, setRegion ] = useState([]);
    const [loading, setLoading]= useState(true);
    useEffect(() => {
        axios(`${Base_URL}`).then((res) =>{
            setRegion(res.data);
            setLoading(false);
        })
    }, []);
  return (
    <FlagContext.Provider value={{ region, setRegion, loading, setLoading }}>
        {children}</FlagContext.Provider>
  );
};

export default FlagProvider;