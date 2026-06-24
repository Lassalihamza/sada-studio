import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AppRouter } from './routes/AppRouter';

export default function App() {
  return (
    <LanguageProvider>
      <AppRouter />
    </LanguageProvider>
  );
}
