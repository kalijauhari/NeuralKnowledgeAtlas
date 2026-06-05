import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = false,
  glow = false,
  onClick,
}) => {
  const baseStyles = 'glass rounded-xl p-6 backdrop-blur-xl';
  const hoverStyles = hover ? 'glass-hover cursor-pointer' : '';
  const glowStyles = glow ? 'glow-border' : '';
  
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -4 } : {}}
      transition={{ duration: 0.2 }}
      className={clsx(baseStyles, hoverStyles, glowStyles, className)}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};


