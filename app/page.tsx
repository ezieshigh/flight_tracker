'use client';

import { useState, useRef, FormEvent } from 'react';
import { searchFlights, Flight } from '@/lib/mockFlights';

export default function Home() {
  const [flightNumber, setFlightNumber] = useState('');
  const [results, setResults] = useState<Flight[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();

    // Play sound
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        // Ignore autoplay errors
      });
    }

    if (!flightNumber.trim()) return;

    setIsSearching(true);
    setHasSearched(false); // Reset to show searching state clearly if needed, or keep previous results until new ones arrive. 
    // Actually, let's clear results to show "Scanning..."
    setResults([]);

    try {
      const flights = await searchFlights(flightNumber);
      setResults(flights);
    } catch (error) {
      console.error("Search failed", error);
    } finally {
      setIsSearching(false);
      setHasSearched(true);
    }
  };

  return (
    <main className="arcade-container">
      <h1 className="arcade-title">Flight Arcade</h1>
      <p className="arcade-subtitle">Type your flight number to see details</p>

      <form onSubmit={handleSearch} className="arcade-form">
        <input
          type="text"
          className="arcade-input"
          placeholder="FLIGHT NO."
          value={flightNumber}
          onChange={(e) => setFlightNumber(e.target.value)}
          disabled={isSearching}
        />
        <button type="submit" className="arcade-button" disabled={isSearching}>
          {isSearching ? 'SEARCHING...' : 'START'}
        </button>
      </form>

      <div className="status-line">
        {!hasSearched && !isSearching && "INSERT COIN (OR FLIGHT NUMBER)"}
        {isSearching && "SCANNING SKYWAYS..."}
        {hasSearched && !isSearching && results.length === 0 && (
          <span className="status-error">NO FLIGHTS FOUND</span>
        )}
        {hasSearched && !isSearching && results.length > 0 && (
          <span>{results.length} FLIGHT(S) FOUND</span>
        )}
      </div>

      {results.length > 0 && (
        <div className="results-container">
          {results.map((flight) => (
            <div key={flight.id} className="flight-card">
              <div className="flight-number">{flight.flightNumber}</div>
              <div className="flight-details">
                <div className="flight-leg">
                  <span className="leg-label">DEPARTURE</span>
                  <span className="leg-time">{flight.departureTime.split(' ')[1]}</span>
                  <span className="leg-loc">{flight.departureCity} ({flight.departureCode})</span>
                </div>
                <div className="flight-leg" style={{ textAlign: 'right' }}>
                  <span className="leg-label">ARRIVAL</span>
                  <span className="leg-time">{flight.arrivalTime.split(' ')[1]}</span>
                  <span className="leg-loc">{flight.arrivalCity} ({flight.arrivalCode})</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sound Effect */}
      <audio ref={audioRef} src="/sounds/arcade-beep.mp3" />
    </main>
  );
}
