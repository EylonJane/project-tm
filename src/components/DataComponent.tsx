import React, { useState, useEffect } from "react";

function DataComponent() {
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const fetchData = async () => {
		setLoading(true);
		const fetchedData = await fetch("/api/data");
		const res = await fetchedData.json();
		if (res.error) {
			setError(res.error);
		}
		setData(res.data);
		setLoading(false);
	};

	useEffect(() => {
		fetchData();
	}, []);

	if (error) {
		return <div>{error}</div>;
	}

	return (
		<div>
			<h1>Data</h1>
			{loading ? <p>Loading...</p> : <p>{data}</p>}
		</div>
	);
}

export default DataComponent;
