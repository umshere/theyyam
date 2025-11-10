import React, { useState } from 'react';
import { generateCustomItinerary } from '../services/geminiService';
import { GeoCoordinates, GroundingChunk } from '../types';
import GeminiResultViewer from './GeminiResultViewer';

const GeminiPlanner: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [startDate, setStartDate] = useState<string>('');
    const [endDate, setEndDate] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<{ text: string; groundingChunks: GroundingChunk[] } | null>(null);
    const [location, setLocation] = useState<GeoCoordinates | undefined>(undefined);
    const [locationStatus, setLocationStatus] = useState<string>('Use your current location for better results.');

    const handleLocation = () => {
        setLocationStatus('Fetching location...');
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setLocation({ lat: latitude, lng: longitude });
                setLocationStatus(`Location captured: ${latitude.toFixed(2)}, ${longitude.toFixed(2)}`);
            },
            (err) => {
                console.error("Error getting location", err);
                setLocationStatus('Could not get location. Please enable permissions.');
            }
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) {
            setError('Please enter your travel plans.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setResult(null);

        let fullPrompt = prompt;
        if (startDate && endDate) {
            fullPrompt += ` I am planning to travel between ${startDate} and ${endDate}.`;
        } else if (startDate) {
            fullPrompt += ` I am planning to travel starting around ${startDate}.`;
        }


        try {
            const response = await generateCustomItinerary(fullPrompt, location);
            setResult(response);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 mb-12 bg-stone-800/30 rounded-lg border border-amber-800/50">
            <h2 className="text-3xl font-bold text-center text-amber-400 mb-2">Plan a Custom Trip with AI</h2>
            <p className="text-center text-stone-400 mb-6 max-w-2xl mx-auto">
                Have specific dates or interests? Describe your ideal Theyyam experience, and our AI guide will craft a personalized itinerary for you.
            </p>

            <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., 'I'm in Kannur and want to see a fierce, night-time Theyyam.'"
                    className="w-full h-28 p-3 bg-stone-900 border-2 border-stone-700 rounded-lg text-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    disabled={isLoading}
                />
                 <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="start-date" className="block text-sm font-medium text-stone-400 mb-1">Start Date</label>
                        <input 
                            type="date"
                            id="start-date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full p-2 bg-stone-900 border-2 border-stone-700 rounded-lg text-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                            disabled={isLoading}
                        />
                    </div>
                    <div>
                        <label htmlFor="end-date" className="block text-sm font-medium text-stone-400 mb-1">End Date</label>
                        <input 
                            type="date"
                            id="end-date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full p-2 bg-stone-900 border-2 border-stone-700 rounded-lg text-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                            disabled={isLoading}
                        />
                    </div>
                </div>
                <div className="mt-4 flex flex-col sm:flex-row gap-4 items-center">
                    <button
                      type="button"
                      onClick={handleLocation}
                      className="flex-grow w-full sm:w-auto text-center bg-blue-800/70 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-300 disabled:opacity-50"
                      disabled={isLoading}
                      >
                       <div className="flex items-center justify-center space-x-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
                            <span>Use My Location</span>
                       </div>
                    </button>
                    <button
                        type="submit"
                        className="flex-grow w-full sm:w-auto text-center bg-red-800/70 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Generating...' : 'Create My Itinerary'}
                    </button>
                </div>
                 <p className="text-xs text-stone-500 text-center mt-2">{locationStatus}</p>
            </form>

            {isLoading && (
                <div className="text-center mt-6">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-amber-400"></div>
                    <p className="mt-2 text-stone-400">Our AI guide is planning your journey...</p>
                </div>
            )}

            {error && <p className="text-center mt-6 text-red-400 bg-red-900/30 p-3 rounded-lg">{error}</p>}

            {result && (
                <div className="mt-8">
                    <GeminiResultViewer result={result} />
                </div>
            )}
        </div>
    );
};

export default GeminiPlanner;