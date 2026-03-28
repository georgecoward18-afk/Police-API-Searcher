import React from 'react';
import { useState, useEffect } from 'react';
import Dropdown from './Dropdown';

export default function Crimes({ selectCrime, setSelectCrime, date=null }) {
    const [crimes, setCrimes] = useState([]);
    const [error, setError] = useState('');

let crimeAPI;
    if (date) {crimeAPI = `https://data.police.uk/api/crime-categories?date=${date}` }
    else {crimeAPI = 'https://data.police.uk/api/crime-categories'}

    useEffect(() => {
        setCrimes([]);
   fetch(crimeAPI)
   .then((response) => {
    if (!response.ok) {
            throw new Error("Network response was not ok");}
    return response.json();})
    .then((data) => setCrimes(data))
        .catch((err) => setError(err.message))}, [date]);


    return (
        <div>
            <h3 className='center'>Select the Crime Category</h3>
            <div className='center'><Dropdown data={crimes} value={selectCrime} onChange={setSelectCrime} className='center' /></div>
            
        </div>
    )
}