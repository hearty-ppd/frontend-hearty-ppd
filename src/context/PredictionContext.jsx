import React, { createContext, useContext, useState } from 'react';

const PredictionContext = createContext();

export const PredictionProvider = ({ children }) => {
  const [predictions, setPredictions] = useState([]);
  const [lastPrediction, setLastPrediction] = useState(null);

  const addPrediction = (prediction) => {
    const newPrediction = {
      ...prediction,
      id: Date.now(),
      timestamp: new Date(),
    };
    setPredictions([newPrediction, ...predictions]);
    setLastPrediction(newPrediction);
  };

  return (
    <PredictionContext.Provider
      value={{
        predictions,
        lastPrediction,
        addPrediction,
      }}
    >
      {children}
    </PredictionContext.Provider>
  );
};

export const usePrediction = () => {
  const context = useContext(PredictionContext);
  if (!context) {
    throw new Error('usePrediction must be used within PredictionProvider');
  }
  return context;
};
