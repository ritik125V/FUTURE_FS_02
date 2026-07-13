'use client';

import React, { useEffect, useState } from 'react';
import BeautifulLoader from './BeautifulLoader';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingWrapperProps {
  children: React.ReactNode;
}

export const LoadingWrapper: React.FC<LoadingWrapperProps> = ({ children }) => {
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if the intro has already been shown in this session
    const hasIntroCompleted = sessionStorage.getItem('gehna_intro_completed');
    
    if (hasIntroCompleted === 'true') {
      setIsLoading(false);
    }
    
    setMounted(true);
  }, []);

  const handleLoadingComplete = () => {
    sessionStorage.setItem('gehna_intro_completed', 'true');
    setIsLoading(false);
  };

  // Prevent flash of page content before checking sessionStorage
  if (!mounted) {
    return <div className="fixed inset-0 bg-[#070707]" />;
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-99 flex flex-col justify-between bg-[#070707] text-[#E5E5E5] font-body overflow-hidden"
          >
            <BeautifulLoader onComplete={handleLoadingComplete} />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={isLoading ? { opacity: 0 } : { opacity: 1 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        className="flex-grow flex flex-col min-h-screen"
      >
        {children}
      </motion.div>
    </>
  );
};

export default LoadingWrapper;
