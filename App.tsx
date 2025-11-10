import React, { useState } from 'react';
import { ItineraryPackage } from './types';
import { sampleItineraries } from './data/sampleData';
import Header from './components/Header';
import Footer from './components/Footer';
import ItineraryCard from './components/ItineraryCard';
import ItineraryDetail from './components/ItineraryDetail';
import GeminiPlanner from './components/GeminiPlanner';

const App: React.FC = () => {
  const [selectedItinerary, setSelectedItinerary] = useState<ItineraryPackage | null>(null);

  const handleSelectItinerary = (itinerary: ItineraryPackage) => {
    setSelectedItinerary(itinerary);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedItinerary(null);
  };

  return (
    <div className="min-h-screen bg-stone-900 font-sans">
      <Header />
      <main>
        {selectedItinerary ? (
          <ItineraryDetail itinerary={selectedItinerary} onBack={handleBack} />
        ) : (
          <div className="container mx-auto px-4 py-8">
            <GeminiPlanner />
            
            <div className="text-center mt-20 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-amber-400">Or, Explore Our Curated Trails</h2>
              <p className="mt-2 text-stone-400 max-w-2xl mx-auto">
                These pre-planned itineraries offer a memorable and authentic Theyyam experience.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sampleItineraries.map(itinerary => (
                <ItineraryCard
                  key={itinerary.id}
                  itinerary={itinerary}
                  onSelect={handleSelectItinerary}
                />
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;