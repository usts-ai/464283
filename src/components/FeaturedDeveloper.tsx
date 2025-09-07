import React from 'react';
import { motion } from 'framer-motion';
import { featuredDeveloper } from '../data/mockData';

const FeaturedDeveloper: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#007BFF]">Développeur à la une</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez notre expert mobile du mois, sélectionné pour son expertise exceptionnelle et ses excellents retours clients.
          </p>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="md:flex">
            <motion.div 
              className="md:w-1/3 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src={featuredDeveloper.avatar} 
                alt={featuredDeveloper.name} 
                className="w-full h-full object-cover"
                style={{ minHeight: '300px' }}
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-sm font-semibold text-white bg-green-500">
                  {featuredDeveloper.status}
                </span>
              </div>
            </motion.div>

            <motion.div 
              className="md:w-2/3 p-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">{featuredDeveloper.name}</h3>
                  <div className="flex items-center">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg 
                          key={i} 
                          className="w-5 h-5"
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">{featuredDeveloper.rating} ({featuredDeveloper.reviewCount} avis)</span>
                  </div>
                </div>
                <div className="mt-4 md:mt-0 flex items-center">
                  <div className="flex items-center mr-6">
                    <svg className="w-5 h-5 text-[#007BFF] mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    <span className="text-sm text-gray-600">{featuredDeveloper.location}</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-[#007BFF] mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span className="text-sm text-gray-600">{featuredDeveloper.yearsOfExperience} ans d'expérience</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 mb-6">{featuredDeveloper.shortBio}</p>

              <div className="mb-8">
                <h4 className="text-sm uppercase font-semibold text-gray-500 mb-3">Compétences</h4>
                <div className="flex flex-wrap gap-2">
                  {featuredDeveloper.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-[#007BFF]/10 text-[#007BFF] text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center pt-6 border-t border-gray-100">
                <div className="mb-4 sm:mb-0">
                  <span className="text-2xl font-bold text-[#007BFF]">{featuredDeveloper.hourlyRate}€</span>
                  <span className="text-gray-600 text-sm"> / heure</span>
                </div>
                <div className="flex space-x-3">
                  <motion.button 
                    className="bg-white border-2 border-[#007BFF] text-[#007BFF] px-6 py-2 rounded-full font-semibold transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Voir profil complet
                  </motion.button>
                  <motion.button 
                    className="bg-[#007BFF] hover:bg-[#0056b3] text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Contacter
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDeveloper;
