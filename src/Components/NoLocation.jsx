import React from 'react';
import { useState, useEffect } from 'react';
import DataDisplay from './DataDisplay';
import Dates from './Dates';
import Crimes from './Crimes';

export default function NoLocation({ force }) {

    const [crimes, setCrimes] = useState([]);
    const [error, setError] = useState('');
    const [type, setType] = useState('');
    const [date, setDate] = useState('');
    const [category, setCategory] = useState('');

    let noLocationAPI;
    if (type === 'crime') {
    if (date) {noLocationAPI = `https://data.police.uk/api/crimes-no-location?category=${category}&date=${date}&force=${force}`}
    else {noLocationAPI = `https://data.police.uk/api/crimes-no-location?category=${category}&force=${force}`}}
    if (type === 'stop-&-search') {
    if (date) {noLocationAPI = `https://data.police.uk/api/stops-no-location?date=${date}&force=${force}`}
    else {noLocationAPI = `https://data.police.uk/api/stops-no-location?force=${force}`}
    }

    useEffect(() => {
        if (!type) {return}
        fetch(noLocationAPI)
        .then((response) => {
        if (!response.ok) {
            throw new Error("Network response was not ok");}
    return response.json();})
    .then((data) => setCrimes(data))
        .catch((err) => setError(err.message))}, [date, force, category, type]);

    if (error) return <p>Error: {error}</p>;
              if (!crimes) return <p>Loading…</p>;

    return (
        <div>
        <div className='divide'></div>
        <div><button className='method' onClick={() => setType('crime')}><div><h3>See Crimes in this Region</h3></div><p>Search for Details of Crimes in the Region.</p></button>
        <button className='method' onClick={() => setType('stop-&-search')}><div><h3>See Stop & Search Data</h3></div><p>Search for Details of Stop & Searches Carried Out in the Region.</p></button></div>
        {type && <Dates onDateChange={setDate} title="Specify the Month to Search By" />}
        {type === 'crime' && <Crimes selectCrime={category} setSelectCrime={setCategory} date={date} />}
        {crimes && <DataDisplay data={crimes} />}
        </div>
    )
}