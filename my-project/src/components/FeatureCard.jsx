import React from 'react';

const FeatureCard = ({ title, description }) => (
  <div className="bg-[#111111] border border-[#262626] rounded-xl p-6 text-left w-full">
    <h3 className="text-white font-semibold text-[15px] mb-2">{title}</h3>
    <p className="text-[#a1a1aa] text-[14px] leading-relaxed">{description}</p>
  </div>
);

export default FeatureCard;
