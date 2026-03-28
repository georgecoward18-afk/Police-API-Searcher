import React from 'react';

export default function DataDisplay({ data, className='displayBlock' }) {

if (!data || typeof data !== "object") return null;

if (Object.keys(data).length === 0) {
    return <p>No data available</p>;
  }

  return (
    <div className={className}>
      {Object.entries(data).map(([key, value]) => ( 
        value ? <div className='set' key={key}>
          <strong>{key}:</strong>{" "}
          {typeof value === "object" ? (
            <DataDisplay data={value} className='indent' />
          ) : (
            key === 'url' || key === 'url_force' ? (<a href={value} target="_blank" rel="noopener noreferrer">{value}</a>) :
            (typeof(value) === 'string' ? value.replaceAll('<p>', '').split('</p>' || <br />).map((text) => {return <><p>{text}</p><br /></>}): value)
          )}
        </div> : null
      ))}
    </div>
    );
  }
