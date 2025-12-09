'use client';

import { X } from 'lucide-react';

type DynamicFieldProps = {
  value: string;
  onChange: (value: string) => void;
  onRemove: () => void;
  placeholder?: string;
  showRemove?: boolean;
};

export function DynamicTextField({ value, onChange, onRemove, placeholder = 'Enter Here', showRemove = true }: DynamicFieldProps) {
  return (
    <div className="flex items-center gap-3">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
      {showRemove && (
        <button
          onClick={onRemove}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}

type IconTextFieldProps = {
  iconUrl?: string;
  text: string;
  onTextChange: (text: string) => void;
  onIconUpload: () => void;
  onRemove: () => void;
  placeholder?: string;
  showRemove?: boolean;
};

export function IconTextField({ iconUrl, text, onTextChange, onIconUpload, onRemove, placeholder = 'Lorem Ipsum', showRemove = true }: IconTextFieldProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onIconUpload}
        className="flex h-12 w-24 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
      >
        {iconUrl ? (
          <img src={iconUrl} alt="Icon" className="h-6 w-6 object-contain" />
        ) : (
          'Add Icon'
        )}
      </button>
      <input
        type="text"
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
      {showRemove && (
        <button
          onClick={onRemove}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}

type TwoColumnFieldProps = {
  value1: string;
  value2: string;
  onChange1: (value: string) => void;
  onChange2: (value: string) => void;
  onRemove: () => void;
  placeholder1?: string;
  placeholder2?: string;
  showRemove?: boolean;
};

export function TwoColumnField({ value1, value2, onChange1, onChange2, onRemove, placeholder1 = 'Lorem Ipsum', placeholder2 = 'Lorem Ipsum', showRemove = true }: TwoColumnFieldProps) {
  return (
    <div className="flex items-center gap-3">
      <input
        type="text"
        value={value1}
        onChange={(e) => onChange1(e.target.value)}
        placeholder={placeholder1}
        className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
      <input
        type="text"
        value={value2}
        onChange={(e) => onChange2(e.target.value)}
        placeholder={placeholder2}
        className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
      {showRemove && (
        <button
          onClick={onRemove}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}

type AddButtonProps = {
  onClick: () => void;
  label: string;
};

export function AddButton({ onClick, label }: AddButtonProps) {
  return (
    <button
      onClick={onClick}
      className="mt-3 text-sm font-medium text-primary transition-colors hover:text-primary/80"
    >
      {label}
    </button>
  );
}
