import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import App from './App';
import './styles/globals.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Use explicit motion so the keepsake's slow, gentle animations actually play
        even on devices/browsers with OS visual effects or battery saver toggled. */}
    <MotionConfig reducedMotion="never">
      <App />
    </MotionConfig>
  </StrictMode>
);
