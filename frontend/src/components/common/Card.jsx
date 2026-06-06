import { motion } from 'framer-motion';
import { classNames } from '../../utils/helpers';

export default function Card({
  children,
  className = '',
  gradient = false,
  hover = true,
  padding = 'p-6',
  animate = true,
  delay = 0,
  onClick,
  ...props
}) {
  const Wrapper = animate ? motion.div : 'div';
  const animateProps = animate
    ? {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay, ease: 'easeOut' },
      }
    : {};

  return (
    <Wrapper
      {...animateProps}
      onClick={onClick}
      className={classNames(
        'rounded-2xl',
        gradient ? 'gradient-border glass-card' : 'glass-card',
        hover && 'transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5',
        onClick && 'cursor-pointer',
        padding,
        className
      )}
      {...props}
    >
      {children}
    </Wrapper>
  );
}
