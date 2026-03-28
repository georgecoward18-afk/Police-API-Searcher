import React from 'react';
import { useState, useEffect } from 'react';
import DataDisplay from './DataDisplay';
import Outcomes from './Outcome';

export default function LocationSpecific({ lng, lat, date }) {

    const [crimes, setCrimes] = useState(null);
    const [error, setError] = useState('');
    const [outcomes, setOutcomes] = useState(false);

    const locationAPI = `https://data.police.uk/api/crimes-at-location?date=${date}&lat=${lat}&lng=${lng}`

useEffect(() => {
    if (!date || !lat || !lng || outcomes) return;
    fetch(locationAPI)
    .then((response) => {
        if (!response.ok) {
            throw new Error("Network response was not ok");}
    return response.json();})
    .then((data) => setCrimes(data))
        .catch((err) => setError(err.message))}, [date, lat, lng, outcomes]);

    if (!crimes) return <p>Loading…</p>;
if (Array.isArray(crimes) && crimes.length === 0)
  return <p>No crimes found for this location.</p>;


    return (
        <div>
        <h4 className='center'>See Outcomes for Crimes in Local Areas</h4>
        <div><label htmlFor="outcomes">Search for Outcomes of Crimes</label>
        <input type='checkbox' id='outcomes' onChange={(e) => setOutcomes(e.target.checked)} /></div>
        {outcomes && <Outcomes lat={lat} lng={lng} date={date} />}
        {!outcomes && <DataDisplay data={crimes} />}
        </div>
    )
}