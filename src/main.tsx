import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import LanguageProvider from './context/LanguageProvider';
import { applyTheme } from './utils/theme';
import './styles/global.css';

applyTheme();

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
