'use client';

import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { Input, Textarea } from '@/components/atoms/Input';
import { Label } from '@/components/atoms/Label';

export interface FormFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  required?: boolean;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'date' | 'time' | 'datetime-local' | 'search';
  size?: 'sm' | 'md' | 'lg';
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, hint, leftIcon, rightIcon, required, className, id, size, ...props }, ref) => {
    const fieldId = id || `field-${Math.random().toString(36).substr(2, 9)}`;
    const hintId = hint ? `${fieldId}-hint` : undefined;
    const errorId = error ? `${fieldId}-error` : undefined;

    return (
      <div className={cn('w-full', className)}>
        {label && (
          <Label htmlFor={fieldId} required={required} className="mb-1.5">
            {label}
          </Label>
        )}
        <Input
          ref={ref}
          id={fieldId}
          error={error}
          hint={hint}
          leftIcon={leftIcon}
          rightIcon={rightIcon}
          size={size}
          aria-describedby={cn(hintId, errorId)}
          aria-invalid={error ? 'true' : 'false'}
          {...props}
        />
      </div>
    );
  }
);

FormField.displayName = 'FormField';

export interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
}

export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaFieldProps>(
  ({ label, error, hint, required, className, id, ...props }, ref) => {
    const fieldId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    const hintId = hint ? `${fieldId}-hint` : undefined;
    const errorId = error ? `${fieldId}-error` : undefined;

    return (
      <div className={cn('w-full', className)}>
        {label && (
          <Label htmlFor={fieldId} required={required} className="mb-1.5">
            {label}
          </Label>
        )}
        <Textarea
          ref={ref}
          id={fieldId}
          error={error}
          hint={hint}
          aria-describedby={cn(hintId, errorId)}
          aria-invalid={error ? 'true' : 'false'}
          {...props}
        />
      </div>
    );
  }
);

TextareaField.displayName = 'TextareaField';

export interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  options: { value: string; label: string; disabled?: boolean }[];
  placeholder?: string;
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, error, hint, required, options, placeholder, className, id, ...props }, ref) => {
    const fieldId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
    const hintId = hint ? `${fieldId}-hint` : undefined;
    const errorId = error ? `${fieldId}-error` : undefined;

    return (
      <div className={cn('w-full', className)}>
        {label && (
          <Label htmlFor={fieldId} required={required} className="mb-1.5">
            {label}
          </Label>
        )}
        <select
          ref={ref}
          id={fieldId}
          className={cn(
            'w-full bg-white border text-neutral-900 rounded-lg transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-primary-500/20',
            'disabled:bg-neutral-100 disabled:text-neutral-500 disabled:cursor-not-allowed',
            'dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-50',
            'dark:focus:border-primary-400 dark:focus:ring-primary-400/20',
            'px-4 py-2',
            error ? 'border-error-500 focus:border-error-500 focus:ring-error-500/20' : 'border-neutral-300 focus:border-primary-500',
            className
          )}
          aria-describedby={cn(hintId, errorId)}
          aria-invalid={error ? 'true' : 'false'}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <p id={errorId} className="mt-1.5 text-sm text-error-500" role="alert">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={hintId} className="mt-1.5 text-sm text-neutral-500 dark:text-neutral-400">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

SelectField.displayName = 'SelectField';