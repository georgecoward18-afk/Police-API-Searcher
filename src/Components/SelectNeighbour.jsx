import React from 'react';
import { useState, useEffect } from 'react';
import Dropdown from './Dropdown';
import SearchNeighbours from './SearchNeighbours';

export default function SelectNeighbours( { force }) {

const [neighbourhood, setNeighbourhood] = useState([]);
const [selectedNeighbourhood, setSelectedNeighbourhood] = useState('');
const [error, setError] = useState(null);


const baseAPI = `https://data.police.uk/api/${force}/neighbourhoods`

useEffect(() => {
    fetch(baseAPI)
    .then((response) => {
    if (!response.ok) {
        throw new Error("Network response was not ok");}
    return response.json();})
    .then((data) => setNeighbourhood(data))
    .catch((err) => setError(err.message));}, [force]);

    if (error) return <p>Error: {error}</p>;
          if (!neighbourhood.length) return <p>Loading…</p>;

          return (
        <div>
        <h4 className='center'>Search Neighbourhood Details</h4>
        <div className='center'>
        <Dropdown data={neighbourhood} value={selectedNeighbourhood} onChange={setSelectedNeighbourhood} />
        </div>
        <div className='divide'></div>
        {selectedNeighbourhood && <SearchNeighbours force={force} neighbourhood={selectedNeighbourhood} />}
        </div>
    )}