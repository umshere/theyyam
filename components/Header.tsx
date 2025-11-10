import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-stone-900/80 backdrop-blur-sm sticky top-0 z-50 py-4 px-4 md:px-8 border-b border-red-900/50">
      <div className="container mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-red-500 tracking-wider" style={{ fontFamily: 'serif' }}>
          Theyyam Trails
        </h1>
        <p className="text-sm text-amber-300/80 mt-1">
          Journey into the Realm of the Divine Dance
        </p>
      </div>
    </header>
  );
};

export default Header;
