import React from 'react';
import { useState } from 'react';
import DataDisplay from './DataDisplay';

export default function SpecificOutcomes(){

    const [outcome, setOutcome] = useState(null);
    const [error, setError] = useState('');
    const [crimeId, setCrimeId] = useState('');
    const [isValid, setIsValid] = useState(null);

 

    function handleSubmit(){
        setOutcome([]);
        const valid = /^\w{64}$/i.test(crimeId);
        if (!valid){setIsValid(false); return alert("ID must by 64 characters long and can't contain any special characters")}
        fetch(`https://data.police.uk/api/outcomes-for-crime/${crimeId}`)
        .then((response) => {
            if (!response.ok) {throw new Error("Network response was not ok");}
        return response.json();})
        .then((data) => {setOutcome(data)})
        .catch((err) => setError(err.message));
    }

    if (error) return <p>Error: {error}</p>;
              if (isValid && !outcome) return <p>Loading…</p>;

    return (
        <div>
            <h4 className='center'>Search For Outcomes of Specific Crimes</h4>
            <div className='center'><input type='text' onChange={(e) => setCrimeId(e.target.value)} /></div>
            <div className='center'><button onClick={handleSubmit}>Click To Search For Outcome</button></div>
            {outcome && <DataDisplay data={outcome} />}
        </div>
    )
}