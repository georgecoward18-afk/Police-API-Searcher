import React from 'react';

export default function Dropdown({ data=[], value, onChange, ...props }) {
    if (!Array.isArray(data)) return null;
    
    return (
<div className='center'>
<div><select value={value || ""} onChange={(e) => onChange(e.target.value)}>
<option value="" disabled>Select an option</option>
{data.map((item) => (<option key={item.id || item.city} value={item.url || item.id || item.bounds}>{item.name || item.city}</option>))}
</select></div>
</div>
)
}