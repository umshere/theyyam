export interface GeoCoordinates {
  lat: number;
  lng: number;
}

export interface TheyyamEvent {
  id: string;
  name: string;
  temple: string;
  district: 'Kannur' | 'Kasaragod' | 'Wayanad' | 'Kozhikode';
  idealTime: 'Early Morning' | 'Afternoon' | 'Night' | 'Late Night';
  season: string; // e.g., "November - May"
  geo: GeoCoordinates;
  culturalNotes: string;
  etiquette: string[];
  imageUrl: string;
  wikiUrl?: string;
}

export interface ItineraryLeg {
  day: number;
  title: string;
  eventIds: string[];
  description: string;
  travelNotes: string;
}

export interface ItineraryPackage {
  id: string;
  title: string;
  duration: string;
  theyyamCount: number;
  travelDifficulty: 'Easy' | 'Medium' | 'Deep Dive';
  description: string;
  legs: ItineraryLeg[];
  coverImageUrl: string;
  mapRoutePreviewUrl: string;
}

export interface GroundingChunk {
  maps?: {
    uri?: string;
    title?: string;
    placeAnswerSources?: {
      reviewSnippets?: {
        // FIX: Corrected review snippet properties to align with the Gemini API's `GroundingChunk` type.
        // The previous properties `content` and `author` caused a type mismatch error.
        // Based on Google Maps API conventions, these have been updated to `text` and `authorName`.
        text?: string;
        authorName?: string;
      }[];
    };
  };
  web?: {
    uri?: string;
    title?: string;
  };
}
