import { motion } from 'framer-motion';
import { classNames } from '../../utils/helpers';

const variants = {
  primary: 'bg-primary hover:bg-primary-container text-on-primary shadow-md',
  secondary: 'border border-outline-variant text-on-surface hover:bg-surface-container-highest',
  outline: 'bg-transparent border border-primary text-primary hover:bg-primary-container hover:text-on-primary-container',
  ghost: 'bg-transparent text-on-surface-variant hover:text-primary hover:bg-surface-container',
  accent: 'bg-gradient-to-r from-primary to-tertiary text-on-primary shadow-md hover:opacity-90',
  danger: 'bg-error text-on-error hover:bg-error-container hover:text-on-error-container',
};

const sizes = {
  sm: 'px-3 py-1.5 font-label-md text-label-md rounded',
  md: 'px-5 py-2.5 font-label-md text-label-md rounded-lg',
  lg: 'px-7 py-3 font-body-md text-body-md rounded-lg',
  xl: 'px-9 py-4 font-body-lg text-body-lg rounded-xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon = null,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={classNames(
        'inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading ? (
        <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>
      ) : icon ? (
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      ) : null}
      {children}
    </motion.button>
  );
}
