import React from 'react';
import { ItineraryPackage, TheyyamEvent } from '../types';
import { sampleTheyyamEvents } from '../data/sampleData';

interface ItineraryDetailProps {
  itinerary: ItineraryPackage;
  onBack: () => void;
}

const TheyyamInfo: React.FC<{ eventId: string }> = ({ eventId }) => {
    const event = sampleTheyyamEvents.find(e => e.id === eventId);
    if (!event) return null;
    
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${event.geo.lat},${event.geo.lng}`;

    return (
        <div className="mt-4 p-4 bg-stone-900/60 rounded-lg border border-stone-700">
            <div className="flex justify-between items-start">
                <div>
                    <h5 className="font-bold text-red-400 text-lg">{event.name}</h5>
                    <p className="text-sm text-stone-400">{event.temple}, {event.district}</p>
                </div>
                <div className="flex space-x-3 mt-1 flex-shrink-0">
                    <a href={mapUrl} target="_blank" rel="noopener noreferrer" title="View temple on Map" className="text-stone-400 hover:text-amber-400 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
                    </a>
                    {event.wikiUrl && (
                        <a href={event.wikiUrl} target="_blank" rel="noopener noreferrer" title="Learn more on Wikipedia" className="text-stone-400 hover:text-red-400 transition-colors">
                           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6-2.292m0 0V21M12 6.042A8.967 8.967 0 0 1 18 3.75m-6 2.292A8.967 8.967 0 0 0 6 3.75" /></svg>
                        </a>
                    )}
                </div>
            </div>
            <p className="text-sm mt-2 text-stone-300">{event.culturalNotes}</p>
            <div className="mt-3">
                <h6 className="font-semibold text-amber-400 text-sm">Etiquette:</h6>
                <ul className="list-disc list-inside text-sm text-stone-400 space-y-1 mt-1">
                    {event.etiquette.map((tip, i) => <li key={i}>{tip}</li>)}
                </ul>
            </div>
        </div>
    );
};


const ItineraryDetail: React.FC<ItineraryDetailProps> = ({ itinerary, onBack }) => {
  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-amber-400 hover:text-amber-300 transition-colors mb-6"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" /></svg>
        <span>Back to Itineraries</span>
      </button>

      <div className="relative rounded-lg overflow-hidden mb-8">
        <img src={itinerary.coverImageUrl} alt={itinerary.title} className="w-full h-64 md:h-96 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex flex-col justify-end p-8">
            <h1 className="text-3xl md:text-5xl font-bold text-white tracking-wider" style={{ fontFamily: 'serif' }}>{itinerary.title}</h1>
            <p className="text-lg text-stone-300 mt-2 max-w-2xl">{itinerary.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-red-500 mb-4 border-b-2 border-red-900/50 pb-2">Day-by-Day Plan</h2>
            <div className="space-y-6">
                {itinerary.legs.map(leg => (
                    <div key={leg.day} className="p-4 bg-stone-800/40 rounded-lg">
                        <h3 className="text-xl font-semibold text-amber-400">Day {leg.day}: {leg.title}</h3>
                        <p className="mt-2 text-stone-300">{leg.description}</p>
                        <p className="mt-2 text-sm text-stone-500 italic">{leg.travelNotes}</p>
                        <div>
                            {leg.eventIds.map(id => <TheyyamInfo key={id} eventId={id} />)}
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div>
            <h2 className="text-2xl font-bold text-red-500 mb-4 border-b-2 border-red-900/50 pb-2">Trip Details</h2>
            <div className="bg-stone-800/40 rounded-lg p-4 space-y-3">
                 <div className="flex justify-between">
                    <span className="font-semibold text-stone-400">Duration:</span>
                    <span className="text-white">{itinerary.duration}</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="font-semibold text-stone-400">Theyyams:</span>
                    <span className="text-white">{itinerary.theyyamCount}</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="font-semibold text-stone-400">Difficulty:</span>
                    <span className="text-white">{itinerary.travelDifficulty}</span>
                 </div>
            </div>
             <div className="mt-6">
                 <h3 className="text-xl font-semibold text-amber-400 mb-3">Overall Route Preview</h3>
                 <a href={itinerary.mapRoutePreviewUrl} target="_blank" rel="noopener noreferrer" 
                    className="block w-full text-center bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg transition-colors">
                    Open Route in Google Maps
                 </a>
                 <p className="text-xs text-center mt-2 text-stone-500">Shows the general travel path between performance areas.</p>
             </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryDetail;