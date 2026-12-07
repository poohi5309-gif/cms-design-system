import React from 'react';
import { colors } from '../../tokens/colors';
import { spacing } from '../../tokens/spacing';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: {
    padding: `${spacing[2]} ${spacing[3]}`,
    fontSize: '0.875rem',
  },
  md: {
    padding: `${spacing[3]} ${spacing[4]}`,
    fontSize: '1rem',
  },
  lg: {
    padding: `${spacing[4]} ${spacing[6]}`,
    fontSize: '1.125rem',
  },
};

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    backgroundColor: colors.primary[600],
    color: colors.text.inverse,
    border: 'none',
  },
  secondary: {
    backgroundColor: colors.gray[100],
    color: colors.text.primary,
    border: `1px solid ${colors.gray[300]}`,
  },
  ghost: {
    backgroundColor: 'transparent',
    color: colors.text.primary,
    border: 'none',
  },
  danger: {
    backgroundColor: colors.error,
    color: colors.text.inverse,
    border: 'none',
  },
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      disabled,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const baseStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing[2],
      borderRadius: '6px',
      fontWeight: 500,
      cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
      opacity: disabled || isLoading ? 0.6 : 1,
      width: fullWidth ? '100%' : 'auto',
      transition: 'all 0.15s ease',
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...style,
    };

    return (
      <button
        ref={ref}
        style={baseStyle}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? 'Loading...' : children}
      </button>
    );
  }
);

Button.displayName = 'Button';
