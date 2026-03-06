import React from 'react';

const BaseButton = ({ children, className = '' }) => (
    <button className={`bg-white text-black font-semibold px-6 py-2.5 rounded-lg hover:bg-gray-100 transition-colors ${className}`}>
        {children}
    </button>
);

export default BaseButton;
