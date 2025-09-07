import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DeveloperCard from '../components/DeveloperCard';
import FeaturedDeveloper from '../components/FeaturedDeveloper';
import TechStack from '../components/TechStack';
import StatisticsSection from '../components/StatisticsSection';
import { developers } from '../data/mockData';

const HomePage: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    });
  }, [controls]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#007BFF]/5 to-[#40E0D0]/5 text-gray-800">
      <Header />
      
      {/* Hero Section */}
      <motion.section
        className="relative px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32"
        initial={{ opacity: 0, y: 50 }}
        animate={controls}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <motion.div 
              className="md:w-1/2 mb-10 md:mb-0"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#007BFF]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                Trouvez le <span className="text-[#7B1FA2]">développeur mobile</span> idéal pour votre projet
              </motion.h1>
              <motion.p 
                className="text-lg md:text-xl mb-8 text-gray-600 max-w-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.7 }}
              >
                Connectez-vous avec les meilleurs talents en développement mobile, spécialisés en React Native, Flutter, Swift et Kotlin.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.9 }}
              >
                <button className="bg-[#007BFF] hover:bg-[#0056b3] text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  Rechercher un développeur
                </button>
                <button className="border-2 border-[#007BFF] text-[#007BFF] hover:bg-[#007BFF]/10 font-semibold py-3 px-8 rounded-full transition-all duration-300">
                  En savoir plus
                </button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="md:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <img 
                src="https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Développeur mobile" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>
      
      {/* Tech Stack Section */}
      <TechStack />
      
      {/* Featured Developer Section */}
      <FeaturedDeveloper />
      
      {/* Statistics Section */}
      <StatisticsSection />
      
      {/* Developers Grid */}
      <section className="px-4 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-2 text-center text-[#007BFF]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Nos développeurs mobiles disponibles
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-600 mb-12 text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Parcourez notre sélection de développeurs qualifiés et trouvez le partenaire idéal pour votre prochain projet.
          </motion.p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {developers.map((developer, index) => (
              <motion.div
                key={developer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <DeveloperCard developer={developer} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <motion.section 
        className="py-16 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Prêt à démarrer votre projet mobile ?
          </motion.h2>
          <motion.p 
            className="text-lg mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Que vous soyez une startup ou une grande entreprise, nous avons les développeurs mobiles parfaitement adaptés à vos besoins spécifiques.
          </motion.p>
          <motion.button 
            className="bg-white text-[#007BFF] font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            Démarrer votre recherche maintenant
          </motion.button>
        </div>
      </motion.section>
      
      <Footer />
    </div>
  );
};

export default HomePage;
