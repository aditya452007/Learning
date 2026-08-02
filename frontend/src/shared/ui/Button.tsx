import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'dark' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-heading font-semibold rounded-full transition-all duration-200 active:scale-[0.97] cursor-pointer disabled:opacity-50 disabled:pointer-events-none';

  const variants = {
    primary:
      'bg-[#EF4444] text-white border-2 border-[#151313] hover:bg-[#dc2626] shadow-sm hover:shadow-md transition-shadow',
    secondary:
      'bg-[#BE94F5] text-[#151313] border-2 border-[#151313] hover:bg-[#ad7ef3] shadow-sm hover:shadow-md transition-shadow',
    dark:
      'bg-[#151313] text-white border-2 border-[#151313] hover:bg-[#252323] shadow-sm hover:shadow-md transition-shadow',
    ghost:
      'bg-transparent text-[#151313] hover:bg-black/5 border-2 border-transparent',
    outline:
      'bg-white text-[#151313] border-2 border-[#151313] hover:bg-[#F7F7F5] shadow-sm hover:shadow-md transition-shadow',
  };

  const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3.5 text-lg',
  };

  return (
    <button
      className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
      {...props}
    >
      {children}
    </button>
  );
};
