import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface BadgeProps {
  variant?: 'purple' | 'yellow' | 'dark' | 'white';
  className?: string;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'purple',
  className,
  children,
}) => {
  const baseStyles =
    'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border border-[#151313] tracking-wide';

  const variants = {
    purple: 'bg-[#BE94F5] text-[#151313]',
    yellow: 'bg-[#FCCC42] text-[#151313]',
    dark: 'bg-[#151313] text-white border-transparent',
    white: 'bg-white text-[#151313]',
  };

  return (
    <span className={twMerge(clsx(baseStyles, variants[variant], className))}>
      {children}
    </span>
  );
};
