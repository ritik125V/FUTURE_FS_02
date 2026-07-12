'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { styra } from '@/lib/styra';
export interface ThemeContextType {
  modernTheme: boolean;
  toggleTheme: () => void;
  setTheme: (value: boolean) => void;
}

// NEXT_STYRA_API_KEY

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default to false (traditional theme) as per requirement

  const [modernTheme, setModernTheme] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);




  async function getTheme(){
    const theme  = await styra.getVariable('modern_theme' , false)
    setModernTheme(Boolean(theme))
  }

  useEffect(() => {
    getTheme();
  }, []);





  
  useEffect(() => {
    
    const stored = localStorage.getItem('gehna-modern-theme');
    if (stored) {
      setModernTheme(stored === 'true');
    }
    setMounted(true);
  }, []);
  const updateRootTheme = (isModern: boolean) => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;
    
    // Add transition class to animate properties smoothly during change
    root.classList.add('theme-transitioning');
    
    if (isModern) {
      root.classList.add('modern');
      root.classList.remove('traditional');
    } else {
      root.classList.add('traditional');
      root.classList.remove('modern');
    }
    
    // Clean up transition class after transition completes
    const timer = setTimeout(() => {
      root.classList.remove('theme-transitioning');
    }, 600);
    
    return () => clearTimeout(timer);
  };

  const toggleTheme = () => {
    const newValue = !modernTheme;
    setModernTheme(newValue);
    localStorage.setItem('gehna-modern-theme', String(newValue));
    updateRootTheme(newValue);
  };

  const setTheme = (value: boolean) => {
    setModernTheme(value);
    localStorage.setItem('gehna-modern-theme', String(value));
    updateRootTheme(value);
  };

  // Sync initial render theme
  useEffect(() => {
    updateRootTheme(modernTheme);
  }, [mounted]);

  return (
    <ThemeContext.Provider value={{ modernTheme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
