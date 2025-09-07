import React from 'react';
import { motion } from 'framer-motion';
import { Developer } from '../data/mockData';

interface DeveloperCardProps {
  developer: Developer;
}

const DeveloperCard: React.FC<DeveloperCardProps> = ({ developer }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
      whileHover={{ y: -5 }}
    >
      <div className="relative">
        <img 
          src={developer.avatar} 
          alt={developer.name} 
          className="w-full h-48 object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
            developer.status === 'Disponible' 
              ? 'bg-green-500' 
              : developer.status === 'Partiellement disponible' 
              ? 'bg-yellow-500'
              : 'bg-red-500'
          }`}>
            {developer.status}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-gray-800">{developer.name}</h3>
          <span className="text-sm font-medium text-[#007BFF]">{developer.yearsOfExperience} ans d'exp.</span>
        </div>
        
        <p className="text-gray-600 mb-4 text-sm">{developer.shortBio}</p>
        
        <div className="mb-4">
          <h4 className="text-xs uppercase font-semibold text-gray-500 mb-2">Spécialités</h4>
          <div className="flex flex-wrap gap-2">
            {developer.skills.slice(0, 4).map((skill) => (
              <span 
                key={skill}
                className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-md"
              >
                {skill}
              </span>
            ))}
            {developer.skills.length > 4 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-md">
                +{developer.skills.length - 4}
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex items-center">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg 
                  key={i} 
                  className={`w-4 h-4 ${i < Math.floor(developer.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="ml-1 text-xs text-gray-500">({developer.reviewCount})</span>
          </div>
          <button className="text-sm font-medium text-[#007BFF] hover:text-[#0056b3] transition-colors">
            Voir profil
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default DeveloperCard;
