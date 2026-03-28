import React from 'react';
import { useState, useEffect} from 'react'; 
import DataDisplay from './DataDisplay';

export default function Outcomes({ lng, lat, date=null}) {

    const [outcomes, setOutcomes] = useState([]);
    const [error, setError] = useState('');

let outcomeAPI;
    if (date) {outcomeAPI = `https://data.police.uk/api/outcomes-at-location?date=${date}&lat=${lat}&lng=${lng}`;}
    else {outcomeAPI = `https://data.police.uk/api/outcomes-at-location?date=${date}&lat=${lat}&lng=${lng}`}

    useEffect(() => {
        fetch(outcomeAPI)
        .then((response) => {
            if (!response.ok) {throw new Error("Network response was not ok");}
        return response.json();})
        .then((data) => {setOutcomes(data)})
        .catch((err) => setError(err.message));}, [lng, lat, date])

        if (error) return <p>Error: {error}</p>;
              if (!outcomes.length) return <p>Loading…</p>;

    return (
        <>
        <h3>See Outcome Data</h3>
        <DataDisplay data={outcomes} />
        </>
    )
}