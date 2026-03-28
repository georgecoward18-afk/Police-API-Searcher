import React from 'react';
import { useState, useEffect } from 'react';
import Dropdown from './Dropdown';
import DataDisplay from './DataDisplay';
import Dates from './Dates';
import Crimes from './Crimes.jsx';

export default function TestInput() {
  const [bounds, setBounds] = useState(null);
  const [type, setType] = useState(null);
  const [date, setDate] = useState(null);
  const [category, setCategory] = useState(null);
  const [crime, setCrime] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!bounds || !date || !type) return;

  if (type === 'crime' && !category) return;
    setCrime(null);
    let api;
    if (type === 'crime') {api = `https://data.police.uk/api/crimes-street/${category}?date=${date}&poly=${bounds}`}
    if (type === 'search') {api = `https://data.police.uk/api/stops-street?date=${date}&poly=${bounds}`}
    fetch(api)
    .then((response) => {
      if (!response.ok) {throw new Error("Network response was not ok")}
      return response.json();})
      .then((data) => {setCrime(data)})
      .catch((err) => setError(err.message));}, [bounds, category, date, type])

  const ukCitySquares = [
  {
    city: "London",
    bounds: '51.5274,-0.1478:51.5274,-0.1078:51.4874,-0.1078:51.4874,-0.1478'
  },
  {
    city: "Birmingham",
    bounds: '52.5062,-1.9104:52.5062,-1.8704:52.4662,-1.8704:52.4662,-1.9104'
  },
  {
    city: "Manchester",
    bounds: '53.5008,-2.2626:53.5008,-2.2226:53.4608,-2.2226:53.4608,-2.2626'
  },
  {
    city: "Leeds",
    bounds: '53.8208,-1.5691:53.8208,-1.5291:53.7808,-1.5291:53.7808,-1.5691'
  },
  {
    city: "Glasgow",
    bounds: '55.8842,-4.2718:55.8842,-4.2318:55.8442,-4.2318:55.8442,-4.2718'
  },
  {
    city: "Sheffield",
    bounds: '53.4011,-1.4901:53.4011,-1.4501:53.3611,-1.4501:53.3611,-1.4901'
  },
  {
    city: 'Bradford',
    bounds: '53.8150,-1.7794:53.8150,-1.7394:53.7750,-1.7394:53.7750,-1.7794'
  },
  {
    city: "Liverpool",
    bounds: '53.4284,-3.0116:53.4284,-2.9716:53.3884,-2.9716:53.3884,-3.0116'
  },
  {
    city: "Edinburgh",
    bounds: '55.9733,-3.2083:55.9733,-3.1683:55.9333,-3.1683:55.9333,-3.2083'
  },
  {
    city: "Bristol",
    bounds: '51.4745,-2.6079:51.4745,-2.5679:51.4345,-2.5679:51.4345,-2.6079'
  },
  {
    city: "Cardiff",
    bounds: '51.5016,-3.1991:51.5016,-3.1591:51.4616,-3.1591:51.4616,-3.1991'
  },
  {
    city: "Leicester",
    bounds: '52.6569,-1.1598:52.6569,-1.1198:52.6169,-1.1198:52.6169,-1.1598'
  },
  {
    city: "Coventry",
    bounds: '52.4268,-1.5397:52.4268,-1.4997:52.3868,-1.4997:52.3868,-1.5397'
  },
  {
    city: "Nottingham",
    bounds: '52.9748,-1.1781:52.9748,-1.1381:52.9348,-1.1381:52.9348,-1.1781'
  },
  {
    city: "Newcastle upon Tyne",
    bounds: '54.9983,-1.6378:54.9983,-1.5978:54.9583,-1.5978:54.9583,-1.6378'
  },
  {
    city: "Brighton",
    bounds: '50.8425,-0.1572:50.8425,-0.1172:50.8025,-0.1172:50.8025,-0.1572'
  },
  {
    city: "Hull",
    bounds: '53.7657,-0.3567:53.7657,-0.3167:53.7257,-0.3167:53.7257,-0.3567'
  },
  {
    city: "Plymouth",
    bounds: '50.3955,-4.1627:50.3955,-4.1227:50.3555,-4.1227:50.3555,-4.1627'
  },
  {
    city: "Stoke-on-Trent",
    bounds: '53.0227,-2.1994:53.0227,-2.1594:52.9827,-2.1594:52.9827,-2.1994'
  },
  {
    city: "Southampton",
    bounds: '50.9297,-1.4244:50.9297,-1.3844:50.8897,-1.3844:50.8897,-1.4244'
  }
];



  return (
    <div>
      <h4 className='center'>Search By Area</h4>
      <h5 className='center'>Select from the 20 Largest Cities in the UK</h5>
      <div>
            <button className='method' onClick={() => setType('crime')}><div><h3>Search Crimes</h3></div></button>
            <button className='method' onClick={() => setType('search')}><div><h3>Stop and Search</h3></div></button>
            <div className='divide'></div>
            </div>
      {type && <><div><h4 className='center'>Select the City</h4><Dropdown data={ukCitySquares} value={bounds} onChange={setBounds} /></div><div className='divide'></div></>}
      {bounds && <Dates onDateChange={setDate} title='Select the Month to Search By' />}
      {type === 'crime' && date && 
      <>
      <h5 className='center'>Select the Crime</h5>
      <Crimes selectCrime={category} setSelectCrime={setCategory} date={date} /></>}
      {crime && <DataDisplay data={crime} />}
    </div>
  );
}