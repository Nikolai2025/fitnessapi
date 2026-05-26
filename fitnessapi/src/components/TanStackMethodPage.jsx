import React from 'react';
import { useQuery } from '@tanstack/react-query';


const getBicepsExercises = async () => {
  const apiKey = '7EeemK4EtvWunKgnaEqhJsGhCGEVLUESgTGBUuK3'; 
  const res = await fetch('https://api.api-ninjas.com/v1/exercises?muscle=biceps', {
    headers: { 'X-Api-Key': apiKey }
  });
  if (!res.ok) throw new Error('Fejl i TanStack fetch-funktion');
  return res.json();
};

export default function TanStackMethodPage() {
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['bicepsExercises'],
    queryFn: getBicepsExercises
  });

  return (
    <div>
      <div className="page-header text-tanstack">
        <h2>Metode 2: TanStack Query (Smart Caching)</h2>
        <p>Data lagres sikkert i appens cache. Skifter du væk og kommer her tilbage, vil siden indlæse øjeblikkeligt uden loading-skærm!</p>
      </div>

      {isLoading && <div className="status-message text-tanstack">Henter via TanStack Query...</div>}
      {error && <div className="status-message error-message">⚠️ Fejl: {error.message}</div>}

      <div className="exercise-grid">
        {data && data.map((ex, i) => (
          <div key={i} className="exercise-card b-tanstack">
            <span className="badge badge-tanstack">{ex.difficulty}</span>
            <h3>{ex.name}</h3>
            <p><strong>Udstyr:</strong> {ex.equipment ? ex.equipment.replace('_', ' ') : 'Ingen info'}</p>
            <p className="instructions-snippet">{ex.instructions.substring(0, 100)}...</p>
            
          </div>
        ))}
      </div>
    </div>
  );
}
