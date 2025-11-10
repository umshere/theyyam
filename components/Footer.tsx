import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-6 px-4 md:px-8 mt-12 border-t border-stone-800">
      <div className="container mx-auto text-center">
        <p className="text-sm text-stone-500">
          Theyyam Trails &copy; {new Date().getFullYear()}. Explore with respect and reverence.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
