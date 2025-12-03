import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ResumeProvider } from './store';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ResumeProvider>
      <App />
    </ResumeProvider>
  </StrictMode>,
);
