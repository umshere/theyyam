import React from 'react';
import { ItineraryPackage } from '../types';

interface ItineraryCardProps {
  itinerary: ItineraryPackage;
  onSelect: (itinerary: ItineraryPackage) => void;
}

const ItineraryCard: React.FC<ItineraryCardProps> = ({ itinerary, onSelect }) => {
  const difficultyColor = {
    'Easy': 'bg-green-700/80 text-green-200',
    'Medium': 'bg-amber-700/80 text-amber-200',
    'Deep Dive': 'bg-red-800/80 text-red-200',
  };

  return (
    <div
      className="bg-stone-800/50 rounded-lg overflow-hidden shadow-lg hover:shadow-red-900/50 transition-all duration-300 ease-in-out transform hover:-translate-y-1 cursor-pointer group"
      onClick={() => onSelect(itinerary)}
    >
      <div className="relative overflow-hidden">
        <img
          src={itinerary.coverImageUrl}
          alt={itinerary.title}
          className="w-full h-48 object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent group-hover:from-black/60 transition-colors duration-300"></div>
        <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white tracking-wide">
          {itinerary.title}
        </h3>
        <span
          className={`absolute top-2 right-2 text-xs font-semibold px-2 py-1 rounded-full ${difficultyColor[itinerary.travelDifficulty]}`}
        >
          {itinerary.travelDifficulty}
        </span>
      </div>
      <div className="p-4">
        <p className="text-sm text-stone-400 mb-3">{itinerary.description}</p>
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center space-x-2 text-amber-400">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0h18M12 12.75h.008v.008H12v-.008Z" /></svg>
            <span>{itinerary.duration}</span>
          </div>
          <div className="flex items-center space-x-2 text-red-400">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.287 8.287 0 0 0 3-2.553A8.252 8.252 0 0 1 15.362 5.214Z" /></svg>
            <span>{itinerary.theyyamCount} Theyyams</span>
          </div>
        </div>
      </div>
       <div className="px-4 pb-4">
         <button className="w-full mt-2 text-center bg-red-800/70 hover:bg-red-700 text-white font-semibold py-2 rounded-md transition-colors duration-300 group-hover:bg-red-700">
            View Details
        </button>
       </div>
    </div>
  );
};

export default ItineraryCard;