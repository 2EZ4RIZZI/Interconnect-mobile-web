import React, { useState } from 'react';
import { Clock, Search, Sparkles, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  onSubmitSearch?: (val: string) => void;
  placeholder?: string;
  recentSearches?: string[];
  suggestedKeywords?: string[];
  onRemoveRecent?: (term: string) => void;
  onClearRecent?: () => void;
  rightFilterButton?: React.ReactNode;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onSubmitSearch,
  placeholder = 'Search roles, skills, or companies...',
  recentSearches = [],
  suggestedKeywords = [],
  onRemoveRecent,
  onClearRecent,
  rightFilterButton,
}) => {
  const [open, setOpen] = useState(false);

  const handleSelectTerm = (term: string) => {
    onChange(term);
    onSubmitSearch?.(term);
    setOpen(false);
  };

  return (
    <div style={{ position: 'relative', width: '100%', zIndex: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
        {/* Subtle Neumorphic Inset Search Field */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: '9px',
            minHeight: '46px',
            padding: '0 13px',
            backgroundColor: open ? 'var(--pure-white)' : 'var(--neu-surface)',
            borderRadius: 'var(--radius-md)',
            border: `1.5px solid ${open ? 'var(--deep-storm-blue)' : 'rgba(220, 227, 232, 0.8)'}`,
            boxShadow: open
              ? '0 4px 16px rgba(52, 73, 94, 0.08), 0 0 0 3px rgba(52, 73, 94, 0.07)'
              : 'var(--neu-inset)',
            transition: 'all 0.18s ease',
          }}
        >
          <Search size={17} color={open ? 'var(--deep-storm-blue)' : 'var(--soft-gray)'} />
          <input
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSubmitSearch?.(value);
                setOpen(false);
              }
            }}
            placeholder={placeholder}
            aria-label="Search internships"
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: '13.5px',
              color: 'var(--charcoal)',
              minWidth: 0,
            }}
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label="Clear search"
              style={{
                color: 'var(--soft-gray)',
                display: 'flex',
                padding: '4px',
                borderRadius: '50%',
              }}
            >
              <X size={15} />
            </button>
          )}
        </div>
        {rightFilterButton}
      </div>

      {/* Frosted Glass Search Suggestions Panel */}
      {open && (recentSearches.length > 0 || suggestedKeywords.length > 0) && (
        <>
          <div
            onClick={() => setOpen(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 18 }}
            aria-hidden="true"
          />
          <div
            className="glass-panel animate-fade"
            style={{
              position: 'absolute',
              top: '54px',
              left: 0,
              right: 0,
              borderRadius: 'var(--radius-lg)',
              padding: '13px 14px',
              zIndex: 25,
            }}
          >
            {recentSearches.length > 0 && (
              <div style={{ marginBottom: suggestedKeywords.length > 0 ? '12px' : 0 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                  }}
                >
                  <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--soft-gray)', letterSpacing: '0.04em' }}>
                    RECENT SEARCHES
                  </span>
                  {onClearRecent && (
                    <button
                      type="button"
                      onClick={onClearRecent}
                      style={{ fontSize: '11.5px', fontWeight: 500, color: 'var(--muted-blue)' }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {recentSearches.map((term) => (
                    <div
                      key={term}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '6px 6px',
                        borderRadius: 'var(--radius-xs)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectTerm(term)}
                        style={{
                          flex: 1,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          textAlign: 'left',
                          fontSize: '13px',
                          color: 'var(--charcoal)',
                        }}
                      >
                        <Clock size={14} color="var(--soft-gray)" />
                        <span>{term}</span>
                      </button>
                      {onRemoveRecent && (
                        <button
                          type="button"
                          onClick={() => onRemoveRecent(term)}
                          aria-label={`Remove ${term}`}
                          style={{ padding: '4px', color: 'var(--soft-gray)' }}
                        >
                          <X size={13} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {suggestedKeywords.length > 0 && (
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'var(--soft-gray)',
                    letterSpacing: '0.04em',
                    marginBottom: '8px',
                  }}
                >
                  <Sparkles size={12} color="var(--muted-blue)" />
                  <span>SUGGESTED KEYWORDS</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {suggestedKeywords.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => handleSelectTerm(kw)}
                      className="neu-raised"
                      style={{
                        padding: '5px 11px',
                        borderRadius: 'var(--radius-full)',
                        color: 'var(--deep-storm-blue)',
                        fontSize: '12px',
                        fontWeight: 500,
                      }}
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
