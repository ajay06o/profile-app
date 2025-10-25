import React, { useState } from 'react';

const tabs = [
  { id: 'about', label: 'About Me', content: "Hello! I'm Dave, your sales rep from Salesforce. I've been working at this awesome company for 3 years now. I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a..." },
  { id: 'experiences', label: 'Experiences', content: "This content is specific to Dave's professional and work experiences. You might see a list of roles, achievements, or career highlights here. This section is important for clients to understand his background and expertise in his field." },
  { id: 'recommended', label: 'Recommended', content: "This content provides details on recommended next steps, services, or colleagues based on the current context or user interaction. It acts as a guide for further engagement with Dave or the company." },
];

const TabbedContent = () => {
  const [activeTab, setActiveTab] = useState('about');

  
  const activeContent = tabs.find(tab => tab.id === activeTab)?.content || '';

  return (
    <div className="p-4">
      {/* Tab Navigation */}
      <div className="flex space-x-4 border-b border-gray-700 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              pb-2 transition-colors duration-200 text-sm font-medium
              ${activeTab === tab.id
                ? 'text-blue-400 border-b-2 border-blue-400' 
                : 'text-gray-400 hover:text-white' 
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="text-gray-300 text-base leading-relaxed max-h-40 overflow-y-auto custom-scrollbar">
        {activeContent}
      </div>
    </div>
  );
};

export default TabbedContent;