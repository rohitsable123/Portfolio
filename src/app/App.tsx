import React from 'react';
import { MotionConfig } from 'motion/react';
import { WorldExperience } from './WorldExperience';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <WorldExperience />
    </MotionConfig>
  );
};

export default App;
