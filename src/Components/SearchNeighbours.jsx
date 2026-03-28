import React from 'react';
import { useState, useEffect } from 'react';
import DataDisplay from './DataDisplay';

export default function SearchNeighbours( { force, neighbourhood }) {

const [neighbourDetails, setNeighbourDetails] = useState(null);
const [error, setError] = useState(null);
const [searchType, setSearchType] = useState(null);


    let baseAPI = `https://data.police.uk/api/${force}/${neighbourhood}`;
    if (searchType === 'leader') {baseAPI = `${baseAPI}/people`;}
    else if (searchType === 'boundaries') {baseAPI = `${baseAPI}/boundary`;}
    else if (searchType === 'events') {baseAPI = `${baseAPI}/events`;}
    else if (searchType === 'priorities') {baseAPI = `${baseAPI}/priorities`}
    

    useEffect(() => {
      fetch(baseAPI)
      .then((response) => {
    if (!response.ok) {
        throw new Error("Network response was not ok");}
    return response.json();})
    .then((data) => setNeighbourDetails(data))
    .catch((err) => setError(err.message));}, [baseAPI]);

     if (error) return <p>Error: {error}</p>;
     if (!neighbourDetails) return <p>Loading...</p>;

    return (
        <div>
        <div className='neighbour'>
        <button className='neighbour-method' onClick={() => setSearchType('leader')}><h3>Neighbourhood Leader Details</h3></button>
        <button className='neighbour-method' onClick={() => setSearchType('boundaries')}><h3>Search Neighbourhood Boundaries</h3></button>
        <button className='neighbour-method' onClick={() => setSearchType('events')}><h3>See Upcoming Events</h3></button>
        <button className='neighbour-method' onClick={() => setSearchType('priorities')}><h3>See Neighbourhood Priorities</h3></button>
        </div>
        <div className='center'>
            <button onClick={() => setSearchType(null)}>Reset</button>
        </div>
        <div className='divide'></div>
        {searchType === null && <div><h4 className='center'>Neighbourhood Details</h4></div>}
        {searchType === 'leader' && <div><h4 className='center'>Neighbourhood Leaders</h4></div>}
        {searchType === 'boundaries' && <div><h4 className='center'>Neighbourhood Boundaries</h4></div>}
        {searchType === 'events' && <div><h4 className='center'>Neighbourhood Events</h4></div>}
        {searchType === 'priorities' && <div><h4 className='center'>Neighbourhood Priorities</h4></div>}
        {neighbourDetails && <DataDisplay data={neighbourDetails} />}
        </div>
    )}
