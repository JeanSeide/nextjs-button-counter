"use client";

import React, { useState, useCallback } from 'react';

const clamp = (num, min) => Math.max(num, min);

export default function Counter({ initialCount = 0, initialStep = 1 }) {
  const [count, setCount] = useState(initialCount);
  const [step, setStep] = useState(clamp(initialStep, 1));

  const handleIncrement = useCallback(() => {
    setCount(c => c + step);
  }, [step]);

  const handleDecrement = useCallback(() => {
    setCount(c => {
      const newCount = c - step;
      return newCount >= 0 ? newCount : c;
    });
  }, [step]);

  const handleReset = useCallback(() => {
    setCount(initialCount);
    setStep(clamp(initialStep, 1));
  }, [initialCount, initialStep]);

  const handleStepChange = useCallback((event) => {
    const value = Number(event.target.value);
    const newStep = clamp(value, 1);
    setStep(newStep);
  }, []);

  const isDecrementDisabled = count - step < 0;

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '20px', borderRadius: '8px', maxWidth: '300px' }}>
      <h3>Reusable Button Counter</h3>
      
      <div 
        aria-live="polite" 
        style={{ fontSize: '3em', fontWeight: 'bold', marginBottom: '15px' }}
      >
        {count}
      </div>

      <div>
        <button 
          onClick={handleDecrement} 
          disabled={isDecrementDisabled}
          aria-label={`Decrement count by ${step}`}
        >
          –{step}
        </button>
        <button 
          onClick={handleIncrement}
          aria-label={`Increment count by ${step}`}
          style={{ margin: '0 10px' }}
        >
          +{step}
        </button>
        <button 
          onClick={handleReset}
          aria-label="Reset count"
        >
          Reset
        </button>
      </div>

      <div style={{ marginTop: '15px' }}>
        <label htmlFor={`step-input-${initialCount}`}>
          Step Amount:
        </label>
        <input
          id={`step-input-${initialCount}`}
          type="number"
          value={step}
          onChange={handleStepChange}
          min="1"
          style={{ width: '60px', marginLeft: '10px', padding: '5px' }}
        />
      </div>
      
      <p style={{ fontSize: '0.8em', marginTop: '10px' }}>
        Initial Count: {initialCount}, Initial Step: {initialStep}
      </p>
    </div>
  );
}