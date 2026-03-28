import React from 'react';
import { useState } from 'react';
import DataDisplay from './DataDisplay.jsx';
import Dates from './Dates.jsx';

export default function SearchPoint(){

const [longitude, setLongitude] = useState(null);
const [latitude, setLatitude] = useState(null);
const [type, setType] = useState(null);
const [date, setDate] = useState(null);
const [searchID, setSearchID] = useState(null);
const [searchByID, setSearchByID] = useState(false);
const [crimes, setCrimes] = useState(null);
const [error, setError] = useState('');


function handleClick(){
    const isIDValid = /\d/g.test(searchID);
    setCrimes(null);
        if (type === 'stop') {
        if (!isIDValid){return alert('Location ID must be a number')}
        fetch(`https://data.police.uk/api/stops-at-location?date=${date}&location_id=${searchID}`)
        .then((response) => {
            if (!response.ok) {throw new Error("Network response was not ok");}
    return response.json();})
    .then((data) => setCrimes(data))
    .catch((err) => setError(err.message)); return}
    if (type === 'crimes' && searchByID) {
        if (!isIDValid){return alert('Location ID must be a number')}
        fetch(`https://data.police.uk/api/crimes-at-location?date=${date}&location_id=${searchID}`)
        .then((response) => {
            if (!response.ok) {throw new Error("Network response was not ok");}
    return response.json();})
    .then((data) => setCrimes(data))
    .catch((err) => setError(err.message)); return}
     if (type === 'crimes' && !searchByID) {
        if (!Number.isFinite(longitude)) {return alert('Longitude Must Be a Number')}
        if (!Number.isFinite(latitude)) {return alert('Latitude Must Be a Number')}

        fetch(`https://data.police.uk/api/crimes-at-location?date=${date}&lat=${latitude}&lng=${longitude}`)
        .then((response) => {
            if (!response.ok) {throw new Error("Network response was not ok");}
    return response.json();})
    .then((data) => setCrimes(data))
    .catch((err) => setError(err.message)); return}
    }
    

    if (error) return <p>Error: {error}</p>;

    return (
        <div>
            <h4>Search at a Specific Location</h4>
            <div>
            <button className='method' onClick={() => setType('crimes')}><div><h3>Search Crimes</h3></div></button>
            <button className='method' onClick={() => setType('stop')}><div><h3>Stop and Search</h3></div></button>
            </div>
            <div className='divide'></div>
            {type && <Dates onDateChange={setDate} title={'Set the Month'}/>}
            {date && type === 'stop' && 
            <div className='center'>
                <div><label for='searchID'>Enter the Location ID</label></div>
                <div><input type='number' name='searchID' onChange={(e) => setSearchID(e.target.value)} /></div>
                </div>}
            {date && type === 'crimes' && <div className='center'>
                <div><label for='searchbyID'>Search by Location ID?</label></div>
                <div><input type='checkbox' name='searchbyID' onClick={(e) => setSearchByID(e.target.checked)} /></div>
                </div>}
                {date && type === 'crimes' && searchByID && <div className='center'>
                <input type='number' name='searchID' onChange={(e) => setSearchID(e.target.value)} />
                <label for='searchID'>Enter the Location ID</label>
                </div>}
                {date && !searchByID && type === 'crimes' && <div className='center'><div><label for='longitude'>Enter Longitude Coordinates</label></div>
                <div><input type='number' name='longitude' onChange={(e) => setLongitude(e.target.value)} /></div>
                <div><label for='latitude'>Enter Latitude Coordinates</label></div><div><input type='number' name='latitude' onChange={(e) => {setLatitude(e.target.value)}} />
                </div></div>}
            {((longitude !== null && latitude !== null) || searchID !== null) && 
            <div className='center'>
                <button onClick={handleClick}>Search for Crimes</button>
                </div>}
                {crimes && <DataDisplay data={crimes} />}
            </div>)
            }