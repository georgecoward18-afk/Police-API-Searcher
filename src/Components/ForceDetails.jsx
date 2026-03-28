import React from 'react';
import { useState, useEffect } from "react";
import DataDisplay from './DataDisplay.jsx';
import NoLocation from './NoLocation.jsx';
import SelectNeighbour from './SelectNeighbour.jsx';

export default function SelectForce({ force }){

  const [details, setDetails] = useState(false);
  const [neighbour, setNeighbour] = useState(false);
  const [noLocation, setNoLocation] = useState(false);
  const [forceDetails, setForceDetails] = useState(null);
  const [leaders, setLeaders] = useState(false);
  const [error, setError] = useState(null);

  let forceAPI;
  if (leaders) {forceAPI = `https://data.police.uk/api/forces/${force}/people`}
  else {forceAPI = `https://data.police.uk/api/forces/${force}`}
  
  useEffect(() => {
    fetch(forceAPI)
    .then((response) => {
    if (!response.ok) {
        throw new Error("Network response was not ok");}
    return response.json();})
    .then((data) => setForceDetails(data))
    .catch((err) => setError(err.message));}, [force, leaders, forceAPI]);

     if (error) return <p>Error: {error}</p>;
     if (!forceDetails) return <p>Loading…</p>;
    
        return (

          <div className='force-block'>
            <div>
            <button className='force-method' onClick={() => {setDetails(!details); setNeighbour(false); setNoLocation(false)}} selected={details}><div><h3>Search Force Details</h3></div><p>Search for Details of Neighbourhoods, their Leaders and their Priorities</p></button>
            <button className='force-method' onClick={() => {setNeighbour(!neighbour); setDetails(false); setNoLocation(false)}}><div><h3>Search Neighbourhood Details</h3></div><p>Search for Details of Neighbourhoods, their Leaders and their Priorities</p></button>
            <button className='force-method' onClick={() => {setNoLocation(!noLocation); setNeighbour(false); setDetails(false);}}><div><h3>Search Crimes Within the Force Boundaries</h3></div><p>Search for Details of Crimes and Stop & Search Details, by Force</p></button>
            </div>
            <div>
              {details && <div>
                <label htmlFor='leaders'>Search for Force Leaders</label>
                <input type='checkbox' onChange={(e) => setLeaders(e.target.checked)} />
                <div className='divide'></div>
                <DataDisplay data={forceDetails} />
                </div>}
              {neighbour && <SelectNeighbour force={force} />}
              {noLocation && <NoLocation force={force} />}
            </div>
          </div>
          
        )

}