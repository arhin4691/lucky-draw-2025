'use client';

import styles from './AnimatedBackground.module.css';

interface AnimatedBackgroundProps {
  type?: 'gradient' | 'video';
  videoUrl?: string;
}

export default function AnimatedBackground({ 
  type = 'video', 
  videoUrl = '/bg/bgv.mp4'
}: AnimatedBackgroundProps) {
  return (
    <div className={styles.backgroundContainer}>
      <video
        className={styles.videoBackground}
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
    </div>
  );
}
