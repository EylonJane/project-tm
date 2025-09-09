import React, { useState, useEffect } from 'react';

function DataComponent() {
    const [data, setData] = useState(null);

    const fetchData = () => {
        setData(null)
        fetch('/api/data')
            .then(res => res.json())
            .then(json => setData(json.data));
    };

    useEffect(() => {
        fetchData();
    });

    return (
        <div>
            <h1>Data</h1>
            {data ? <p>{data}</p> : <p>Loading...</p>}
        </div>
    );
}

export default DataComponent;