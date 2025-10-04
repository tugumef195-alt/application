// frontend/src/contexts/ThemeContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';

const themes = {
  default: {
    name: 'Default',
    colors: {
      primary: '#3b82f6',
      secondary: '#1e40af',
      background: '#f8fafc',
      text: '#1f2937',
      card: '#ffffff',
      border: '#e5e7eb'
    }
  },
  dark: {
    name: 'Dark',
    colors: {
      primary: '#60a5fa',
      secondary: '#3b82f6',
      background: '#111827',
      text: '#f9fafb',
      card: '#1f2937',
      border: '#374151'
    }
  },
  blue: {
    name: 'Ocean Blue',
    colors: {
      primary: '#2563eb',
      secondary: '#1d4ed8',
      background: '#dbeafe',
      text: '#1e3a8a',
      card: '#ffffff',
      border: '#93c5fd'
    }
  },
  green: {
    name: 'Forest Green',
    colors: {
      primary: '#059669',
      secondary: '#047857',
      background: '#d1fae5',
      text: '#064e3b',
      card: '#ffffff',
      border: '#a7f3d0'
    }
  },
  purple: {
    name: 'Royal Purple',
    colors: {
      primary: '#7c3aed',
      secondary: '#6d28d9',
      background: '#f3e8ff',
      text: '#581c87',
      card: '#ffffff',
      border: '#d8b4fe'
    }
  },
  orange: {
    name: 'Sunset Orange',
    colors: {
      primary: '#ea580c',
      secondary: '#c2410c',
      background: '#ffedd5',
      text: '#7c2d12',
      card: '#ffffff',
      border: '#fdba74'
    }
  }
};

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('default');

  useEffect(() => {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('theme') || 'default';
    setCurrentTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const applyTheme = (themeName) => {
    const theme = themes[themeName];
    const root = document.documentElement;
    
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--${key}-color`, value);
    });
    
    root.setAttribute('data-theme', themeName);
  };

  const changeTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      applyTheme(themeName);
      localStorage.setItem('theme', themeName);
    }
  };

  const value = {
    currentTheme: themes[currentTheme],
    themes: Object.entries(themes).map(([key, theme]) => ({
      id: key,
      ...theme
    })),
    changeTheme
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};