import './App.css';
import React from 'react';
import { useState } from 'react';
import ForceDetails from './Components/ForceDetails.jsx';
import SelectForce from './Components/SelectForce.jsx';
import SearchCrime from './Components/SearchCrime.jsx';
import SelectArea from './Components/SelectArea.jsx';



function App() {

  const [selectedOption, setSelectedOption] = useState('');
  const [searchMethod, setSearchMethod] = useState('');

  return (
  
    <div className='body'>
      <h1>Search the Police Database</h1>
      
      <div id='display'></div>
      <p className='center'>Set the Search Criteria to See Details, of Forces, Crimes, Key Personnel and More...</p>
      <div className='divide'></div>
      <SelectForce selectedOption={selectedOption} setSelectedOption={setSelectedOption} />
      {selectedOption && <div><button className='method' onClick={() => setSearchMethod('force')}><div><h3>Search Force Details</h3></div><p>Search  for Details of Forces, Neighbourhoods, their Leaders and their Priorities</p></button>
      <button className='method' onClick={() => setSearchMethod('crime')}><div><h3>Search Crime Details</h3></div><p>Search for Details of Crimes, Locations and Outcomes</p></button><div className='divide'></div></div>}
      
      {searchMethod === 'force' && <ForceDetails force={selectedOption} />}
      {searchMethod === 'crime' && <SearchCrime force={selectedOption} />}
      <div className='center'><button id='reset' onClick={() => setSearchMethod('')}>Reset</button></div>

    </div>

  );

}

export default App;
