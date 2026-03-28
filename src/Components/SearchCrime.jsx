import React from 'react';
import { useState } from 'react';
import ByStreet from './ByStreet';
import SpecificOutcomes from './SpecificOutcomes';
import SearchPoint from './SearchPoint.jsx';
import SelectArea from './SelectArea.jsx';

export default function SelectCrime({ force }) {

   const [searchType, setSearchType] = useState(null);

    return (
        <div>
            <div>
            <h2 className='center'>How Do You Want to Search</h2>
            <div>
            <button className='crime-method' onClick={() => setSearchType('streetLevel')}><div><h3>Neighbourhood Level Crimes</h3></div><p>Search for Details of Crimes Within 1 Mile of the Selected Neighbourhood</p></button>
            <button className='crime-method' onClick={() => setSearchType('polygon')}><div><h3>Search By Area</h3></div><p>Search for Details of Crimes Within a Specified Area</p></button>
            <button className='crime-method' onClick={() => setSearchType('point')}><div><h3>Search By Specific Location</h3></div><p>Search for Crimes That Occurred at a Specific Location</p></button>
            <button className='crime-method' onClick={() => setSearchType('outcome')}><div><h3>Search for Outcomes</h3></div><p>Search for the Outcomes of Specified Crimes by ID Number</p></button>
            </div>
            <div className="divide"></div>
            {searchType === 'streetLevel' && <ByStreet force={force} />}
            {searchType === 'polygon' && <SelectArea />}
            {searchType === 'point' && <SearchPoint />}
            {searchType === 'outcome' && <SpecificOutcomes />}
            </div>
        </div>
    )
}