'use client';

import * as React from 'react';
import { useState } from 'react';
import { cn } from './utils/cn';
import { Icon } from './icon';
import { Typo } from './typo';
import { AvatarGroup } from './avatar-group';
import { Avatar, AvatarProps } from './avatar';

export type AutocompleteOption = {
  label: string;
  value: any;
  image?: string;
  group?: Array<AvatarProps>;
};

export interface AutocompleteProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Label text displayed above the input */
  title: string;
  /** Array of options to display (string[] or AutocompleteOption[]) */
  options: AutocompleteOption[] | string[];
  /** Currently selected option */
  selectedOption: AutocompleteOption | string | null;
  /** Callback when an option is selected */
  onSelect: (option: AutocompleteOption | string | null) => void;
  /** Placeholder text for the input */
  placeholder?: string;
  /** Whether the component is disabled */
  disabled?: boolean;
  /** Maximum height of the options dropdown */
  maxHeight?: number;
}

export function Autocomplete({
  className,
  title,
  options,
  selectedOption,
  onSelect,
  placeholder = '',
  disabled = false,
  maxHeight = 152,
  ...props
}: AutocompleteProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showOptions, setShowOptions] = useState(false);

  // Normalize options to AutocompleteOption[] if string[] is provided
  const normalizedOptions: AutocompleteOption[] = Array.isArray(options) && typeof options[0] === 'string'
    ? (options as string[]).map(str => ({ label: str, value: str }))
    : (options as AutocompleteOption[]);

  // Filter options based on search query
  const filteredOptions = !searchQuery
    ? normalizedOptions
    : normalizedOptions.filter((option: AutocompleteOption) =>
        option.label.toLowerCase().includes(searchQuery.toLowerCase())
      );

  function handleInputFocus() {
    if (disabled) return;
    setShowOptions(true);
    if (!selectedOption) setSearchQuery('');
  }

  function handleArrowButton() {
    if (disabled) return;
    setShowOptions(show => !show);
  }

  function handleInputBlur() {
    setTimeout(() => setShowOptions(false), 200);
  }

  function handleSelectOption(option: any) {
    onSelect(option);
    setSearchQuery('');
    setShowOptions(false);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchQuery(e.target.value);
    if (!showOptions) setShowOptions(true);
  }

  function handleClear() {
    onSelect(null);
    setSearchQuery('');
    setShowOptions(false);
  }

  // Check if any option has an image attribute
  const anyOptionHasImage = normalizedOptions.some(opt => !!opt.image);

  return (
    <div className={cn('relative w-full max-w-3xl mx-auto', className)} {...props}>
      <fieldset
        className={cn(
          'w-full min-w-0 rounded-full border primary-white transition-colors duration-200 h-12',
          'border-neutral-100 focus-within:border-primary-blue',
          disabled && 'opacity-60 cursor-not-allowed border-neutral-200'
        )}
      >
        <legend className="ml-4 px-1 text-[12px] leading-none -translate-y-1/2 relative">
          <Typo
            variant="label-lg"
            className={cn(
              'font-normal select-none',
              showOptions ? 'text-primary-blue' : 'text-neutral-600',
              disabled && 'text-neutral-400'
            )}
          >
            {title}
          </Typo>
        </legend>
        <div className="relative h-12">
          {/* Input Field */}
          <input
            type="text"
            value={selectedOption
              ? (typeof selectedOption === 'string'
                  ? selectedOption
                  : selectedOption.label)
              : searchQuery}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            disabled={disabled}
            className={cn(
              'transparent pl-6 w-full rounded-full outline-none transition-all duration-200',
              'text-sm placeholder:text-neutral-500 placeholder:text-sm text-start'
            )}
            placeholder={placeholder}
            onClick={() => !disabled && setShowOptions(true)}
          />
          {/* Action Icons */}
          <div className="absolute right-4 top-0 transform -translate-y-1/2 flex gap-2 w-16 justify-end items-center cursor-pointer">
            {selectedOption && !disabled && (
              <button
                type="button"
                onClick={handleClear}
                className="flex hover:neutral-100 rounded-full transition-colors self-center"
              >
                <Icon name="close" size={26} className="text-neutral-200 hover:text-neutral-700" />
              </button>
            )}
            {!selectedOption && (
              <button
                type="button"
                onClick={handleArrowButton}
                disabled={disabled}
                className={cn(
                  'flex transition-colors',
                  !disabled && 'hover:neutral-100 rounded-full cursor-pointer',
                  disabled && 'cursor-not-allowed'
                )}
              >
                <Icon
                  name="keyboard_arrow_down"
                  size={26}
                  className={cn(
                    'transition-transform duration-300',
                    showOptions ? 'rotate-180' : 'rotate-0',
                    showOptions && !disabled ? 'text-primary-blue' : 'text-neutral-200',
                    disabled && 'text-neutral-400'
                  )}
                />
              </button>
            )}
          </div>
          {/* Options Dropdown */}
          {showOptions && !disabled && (
            <div
              className={cn(
                'primary-white absolute z-20 w-full rounded-3xl shadow-lg overflow-hidden',
                'mt-1'
              )}
              style={{ maxHeight }}
            >
              <div className="overflow-y-auto" style={{ maxHeight }}>
                {filteredOptions.length > 0 ? (
                  <ul className="py-1">
                    {filteredOptions.map((option: AutocompleteOption, index: number) => (
                      <li
                        key={index}
                        className={cn(
                          'px-4 py-2 text-sm cursor-pointer transition-colors flex justify-between items-center',
                          'hover:bg-neutral-50',
                          selectedOption === option && 'bg-neutral-50',
                          index !== filteredOptions.length - 1 && 'border-b border-neutral-50'
                        )}
                        onClick={() => handleSelectOption(option)}
                      >
                        <div className="flex items-center gap-2">
                          {anyOptionHasImage && (
                            <Avatar name={option.label} image={option.image || undefined} />
                          )}
                          <Typo
                            variant="label-lg"
                            className={cn('font-normal text-neutral-600')}
                          >
                            {option.label}
                          </Typo>
                        </div>
                        {Array.isArray(option.group) && option.group.length > 0 && (
                          <AvatarGroup>
                            {option.group.map((member: AvatarProps, i: number) => (
                              <Avatar key={i} name={member.name} image={member.image || undefined} />
                            ))}
                          </AvatarGroup>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-3">
                    <Typo variant="body-sm" className="text-neutral-500">
                      No results found
                    </Typo>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </fieldset>
    </div>
  );
}
               