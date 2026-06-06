import { classNames } from '../../utils/helpers';

const colorVariants = {
  blue: 'bg-primary-fixed text-on-primary-fixed',
  green: 'bg-tertiary-fixed text-on-tertiary-fixed',
  yellow: 'bg-secondary-fixed text-on-secondary-fixed',
  red: 'bg-error-container text-on-error-container',
  purple: 'bg-primary-container text-on-primary-container',
  cyan: 'bg-tertiary-container text-on-tertiary-container',
  gray: 'bg-surface-container-highest text-on-surface-variant',
  primary: 'bg-primary text-on-primary',
  accent: 'bg-tertiary-fixed text-on-tertiary-fixed',
};

const sizeVariants = {
  sm: 'px-2 py-0.5 font-label-md text-[10px]',
  md: 'px-2.5 py-1 font-mono-label text-mono-label',
  lg: 'px-3 py-1.5 font-label-md text-sm',
};

export default function Badge({
  children,
  color = 'blue',
  size = 'md',
  dot = false,
  className = '',
  ...props
}) {
  return (
    <span
      className={classNames(
        'inline-flex items-center gap-1.5 rounded',
        colorVariants[color],
        sizeVariants[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${
          color === 'green' ? 'bg-tertiary' :
          color === 'red' ? 'bg-error' :
          color === 'yellow' ? 'bg-secondary' :
          color === 'blue' ? 'bg-primary' :
          color === 'purple' ? 'bg-primary' :
          'bg-outline'
        }`} />
      )}
      {children}
    </span>
  );
}
