import React, { useState, useEffect } from 'react';

export default function FetchMethodPage() {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);

    const apiKey = '7EeemK4EtvWunKgnaEqhJsGhCGEVLUESgTGBUuK3'; 
    
    fetch('https://api.api-ninjas.com/v1/exercises?muscle=biceps', {
      headers: { 'X-Api-Key': apiKey }
    })
      .then((res) => {
        if (!res.ok) throw new Error('Kunne ikke hente data med fetch');
        return res.json();
      })
      .then((data) => {
        setExercises(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <div className="page-header text-fetch">
        <h2>Metode 1: Traditional Fetch</h2>
      </div>

      {loading && <div className="status-message text-fetch">Henter data via fetch...</div>}
      {error && <div className="status-message error-message">⚠️ Fejl: {error}</div>}

      <div className="exercise-grid">
        {exercises.map((ex, i) => (
          <div key={i} className="exercise-card b-fetch">
            <span className="badge badge-fetch">{ex.difficulty}</span>
            <h3>{ex.name}</h3>
            <p className="instructions-snippet">{ex.instructions.substring(0, 100)}...</p>
          </div>
          
        ))}
      </div>
    </div>
  );
}