'use client';

import { useState } from 'react';
import { cn } from '../../../../lib/utils.ts';
import { InputDefault, InputProps } from '../default/index.tsx';
import { Icon } from '../../../atoms/index.ts';

export type PasswordInputProps = Omit<InputProps, 'type' | 'postfixIcon'>;

export const PasswordInput = ({ disabled, ...props }: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  return (
    <InputDefault
      {...props}
      type={showPassword ? 'text' : 'password'}
      prefixIcon={<Icon name="lock_light" className="h-6 w-6" />}
      disabled={disabled}
      placeholder="Please enter your password"
      autoComplete="current-password"
      postfixIcon={
        <button
          type="button"
          onClick={togglePasswordVisibility}
          disabled={disabled}
          className={cn(
            'pointer-events-auto flex items-center focus:outline-none',
            disabled && 'pointer-events-none',
          )}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? (
            <Icon name="hide_eye_light" className="h-5 w-5" />
          ) : (
            <Icon name="eye_light" className="h-5 w-5" />
          )}
        </button>
      }
    />
  );
};
