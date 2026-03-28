import React from 'react';
import { useState } from 'react';


export default function Dates({ onDateChange, title }){

  const [enterDates, setEnterDates] = useState(false);

    const handleChange = (e) => {
    const value = e.target.value; 
    if (!value) return;

    const [year, month] = value.split('-');
    onDateChange(`${year}-${month}`);
  };

    return (
    <>
    <h3 className='center'>{title}</h3>
    <div>
    <div className='center'><label htmlFor="enter-dates">Select Specific Dates</label></div>
    <div className='center' ><input type='checkbox' id='enter-dates' onChange={(e) => setEnterDates(e.target.checked)}/></div>
    {enterDates && (<div><div className='center'><input type="date" id="start-date" name="start-date" onChange={handleChange} /></div></div>)}
    </div>
    <div className='divide'></div>
    </>
    )
}