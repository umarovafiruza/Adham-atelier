'use client';

import React from 'react';

interface PillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'light' | 'ghost-light';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const PillButton: React.FC<PillButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 select-none';

  const sizeStyles = {
    sm: 'h-8 px-4 text-xs tracking-wider uppercase',
    md: 'h-10 px-6 text-xs tracking-wider uppercase',
    lg: 'h-[50px] px-8 text-xs tracking-widest uppercase font-semibold',
  };

  const variantStyles = {
    primary: 'bg-[#0B0D12] text-white hover:bg-black active:scale-[0.99]',
    secondary: 'bg-[#F5F5F5] text-[#0B0D12] hover:bg-[#EBEBEB] active:scale-[0.99]',
    outline: 'bg-white text-[#0B0D12] border border-[#E5E5E5] hover:border-[#0B0D12] active:scale-[0.99]',
    light: 'bg-white text-[#0D1216] hover:bg-zinc-200 active:scale-[0.99]',
    'ghost-light': 'bg-transparent text-white border border-white/50 hover:bg-white/10 hover:border-white active:scale-[0.99]',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
