import React from 'react';
import { GroundingChunk } from '../types';

interface GeminiResultViewerProps {
  result: {
    text: string;
    groundingChunks: GroundingChunk[];
  };
}

/**
 * A markdown renderer that handles headings, paragraphs, lists, and bold text.
 */
const renderMarkdownContent = (text: string) => {
    if (!text) return null;

    const renderInline = (line: string): React.ReactNode => {
        // This regex splits the string by the bold syntax, keeping the delimiters
        // This allows us to iterate and replace only the bold parts.
        const parts = line.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={i}>{part.slice(2, -2)}</strong>;
            }
            return part; // Return plain text part
        });
    };

    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    let listItems: React.ReactNode[] = [];
    let listType: 'ol' | 'ul' | null = null;

    const flushList = () => {
        if (listItems.length > 0) {
            if (listType === 'ul') {
                elements.push(<ul key={`list-${elements.length}`} className="list-disc list-inside space-y-2 my-3 pl-4">{listItems}</ul>);
            } else if (listType === 'ol') {
                 elements.push(<ol key={`list-${elements.length}`} className="list-decimal list-inside space-y-2 my-3 pl-4">{listItems}</ol>);
            }
            listItems = [];
            listType = null;
        }
    };

    lines.forEach((line, index) => {
        const trimmedLine = line.trim();
        
        // Headings
        if (trimmedLine.startsWith('# ')) {
            flushList();
            elements.push(<h2 key={index} className="text-2xl font-bold text-red-500 mt-6 mb-3 border-b-2 border-red-900/50 pb-2">{renderInline(trimmedLine.substring(2))}</h2>);
            return;
        }
        if (trimmedLine.startsWith('## ')) {
            flushList();
             elements.push(<h3 key={index} className="text-xl font-semibold text-amber-400 mt-4 mb-2">{renderInline(trimmedLine.substring(3))}</h3>);
             return;
        }
        if (trimmedLine.startsWith('### ')) {
            flushList();
            elements.push(<h4 key={index} className="text-lg font-semibold text-stone-300 mt-3 mb-1">{renderInline(trimmedLine.substring(4))}</h4>);
            return;
        }

        // Unordered List
        if (trimmedLine.startsWith('* ') || trimmedLine.startsWith('- ')) {
            if (listType !== 'ul') flushList(); // Flush if changing list type
            listType = 'ul';
            listItems.push(<li key={index}>{renderInline(trimmedLine.substring(2))}</li>);
            return;
        }
        
        // Ordered List
        if (/^\d+\.\s/.test(trimmedLine)) {
            if (listType !== 'ol') flushList(); // Flush if changing list type
            listType = 'ol';
             listItems.push(<li key={index}>{renderInline(trimmedLine.replace(/^\d+\.\s*/, ''))}</li>);
             return;
        }
        
        flushList();
        
        if (trimmedLine) {
             elements.push(<p key={index} className="mb-4 leading-relaxed">{renderInline(trimmedLine)}</p>);
        }
    });

    flushList();

    return <>{elements}</>;
};


const GeminiResultViewer: React.FC<GeminiResultViewerProps> = ({ result }) => {
  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in bg-stone-900/50 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
            <div className="text-center mb-8">
                <h1 className="text-3xl md:text-5xl font-bold text-white tracking-wider" style={{ fontFamily: 'serif' }}>
                    Your Custom Itinerary
                </h1>
            </div>
            <div className="text-stone-300">
                {renderMarkdownContent(result.text)}
            </div>
        </div>

        <div>
            <h2 className="text-2xl font-bold text-red-500 mb-4 border-b-2 border-red-900/50 pb-2">Sources & Locations</h2>
            <div className="bg-stone-800/40 rounded-lg p-4">
                 {result.groundingChunks.length > 0 ? (
                    <ul className="space-y-2">
                        {result.groundingChunks.map((chunk, index) => {
                            const source = chunk.maps || chunk.web;
                            if (!source?.uri) return null;
                            const isMap = !!chunk.maps;

                            return (
                            <li key={index} className="flex items-start space-x-3">
                                <div className="flex-shrink-0 mt-1">
                                    {isMap ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-400"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
                                    ) : (
                                         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-green-400"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A11.953 11.953 0 0 0 12 13.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 0 3 12c0 .778.099 1.533.284 2.253m0 0" /></svg>
                                    )}
                                </div>
                                
                                <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-sm text-stone-300 hover:text-red-400 transition-colors break-all">
                                    {source.title || source.uri}
                                </a>
                            </li>
                            )
                        })}
                    </ul>
                 ) : (
                    <p className="text-sm text-stone-500">No external sources were cited for this plan.</p>
                 )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default GeminiResultViewer;