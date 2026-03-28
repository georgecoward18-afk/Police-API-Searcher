import React from 'react';
import { useState, useEffect } from 'react';
import Dates from './Dates';
import Dropdown from './Dropdown';
import DataDisplay from './DataDisplay';

export default function ByStreet({ force }){

    const [neighbourhood, setNeighbourhood] = useState([]);
    const [error, setError] = useState('');
    const [selectNeighbour, setSelectNeighbour] = useState('');
    const [longitude, setLongitude] = useState(null);
    const [latitude, setLatitude] = useState(null);
    const [date, setDate] = useState(null);
    const [crime, setCrime] = useState(null);
    const [type, setType] = useState('');
    
const baseAPI = `https://data.police.uk/api/${force}/neighbourhoods`;

    useEffect(() => {
        fetch(baseAPI)
        .then((response) => {
        if (!response.ok) {
            throw new Error("Network response was not ok");}
        return response.json();})
        .then((data) => setNeighbourhood(data))
        .catch((err) => setError(err.message));}, [force]);

    useEffect(() => {
        if (!selectNeighbour){return}
        fetch(`https://data.police.uk/api/${force}/${selectNeighbour}`)
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch these neighbourhood details");
      return res.json();
    })
    .then((data) => {
      setLatitude(data.centre.latitude);
      setLongitude(data.centre.longitude);
    })
    .catch((err) => setError(err.message));
}, [selectNeighbour, force]);

    useEffect(() => {
        if (longitude == null || latitude == null || !date || !type) {return}
        setCrime(null);
        fetch(`https://data.police.uk/api/${type}?date=${date}&lat=${latitude}&lng=${longitude}`)
        .then((response) => {if (!response.ok) throw new Error("Network response was not ok");
      return response.json();})
      .then((data) => {
        setCrime(data)})
        .catch((err) => setError(err.message));
    }, [longitude, latitude, date, type])
    
        if (error) return <p>Error: {error}</p>;
        

    return (
        <div>
        <div className='center'>
        <Dropdown data={neighbourhood} value={selectNeighbour} onChange={setSelectNeighbour} />
        </div>
        <div className='divide'></div>
        {selectNeighbour && 
        <div>
            <button className='method' onClick={() => setType('crimes-at-location')}><div><h3>Search Crimes</h3></div></button>
            <button className='method' onClick={() => setType('stops-street')}><div><h3>Stop and Search</h3></div></button>
            <div className='divide'></div>
            </div>}
        {type && <Dates onDateChange={setDate} title={'Select the Month to Search'} />}
        {crime && <DataDisplay data={crime} />}
        </div>
    )
}