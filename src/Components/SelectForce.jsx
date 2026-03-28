import React from 'react';
import { useState, useEffect } from "react";
import Dropdown from './Dropdown.jsx';

export default function SelectForce({ selectedOption, setSelectedOption }){

    const [force, setForce] = useState(null);
    const [error, setError] = useState(null);

const baseAPI = "https://data.police.uk/api/forces"

useEffect(() => {
  
    fetch(baseAPI)
    .then((response) => {
    if (!response.ok) {
        throw new Error("Network response was not ok");}
    return response.json();})
    .then((data) => setForce(data))
    .catch((err) => setError(err.message));}, []);

     if (error) return <p>Error: {error}</p>;
     if (!force) return <p>Loading…</p>;

    return (
        <div>
            
            <h3 className='center'>Select the Police Force You Want to Investigate</h3>
            <div className='center'>
            <Dropdown data={force} value={selectedOption} onChange={setSelectedOption} /></div>
            <div className="divide"></div>
        </div>

    )
}