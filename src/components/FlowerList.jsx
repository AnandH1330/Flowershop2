import axios from 'axios';
import React, { useEffect, useState } from 'react';

function FlowerList() {
  const [flowers, setFlowers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/flowers/')
      .then(response => {
        setFlowers(response.data);  // API-இலிருந்து data
        setLoading(false);
      })
      .catch(err => {
        setError('Error fetching flowers');
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading flowers...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Flower List</h1>
      <ul>
        {flowers.map(flower => (
          <li key={flower.id} className="mb-2 border p-2 rounded">
            <h2 className="text-xl">{flower.name}</h2>
            <p>Price: ${flower.price}</p>
            <p>{flower.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FlowerList;
