import React, { useMemo, useState } from 'react';
import { Bookmark, SlidersHorizontal } from 'lucide-react';
import { BottomSheet } from '../components/ui/BottomSheet';
import { Button } from '../components/ui/Button';
import { EmptyState, ErrorState } from '../components/ui/EmptyState';
import { InternshipCard } from '../components/ui/InternshipCard';
import { PullToRefreshArea } from '../components/ui/Navigation';
import { SearchBar } from '../components/ui/SearchBar';
import { InternshipCardSkeleton } from '../components/ui/Skeleton';
import { useApp } from '../context/AppContext';
import { SUGGESTED_KEYWORDS } from '../data/mockData';
import { ExploreFilters, InternshipCategory, WorkArrangement } from '../types';

const CATEGORIES: InternshipCategory[] = [
  'All',
  'Software & Tech',
  'Product & Design',
  'Data & AI',
  'Business & Finance',
  'Marketing',
];

const DEFAULT_FILTERS: ExploreFilters = {
  category: 'All',
  arrangement: 'All',
  minMatch: 0,
  sortBy: 'match',
  savedOnly: false,
};

export const ExploreScreen: React.FC = () => {
  const {
    internships,
    companies,
    matchMap,
    savedIds,
    applications,
    recentSearches,
    isLoadingSkeleton,
    hasError,
    toggleSave,
    openSubView,
    addRecentSearch,
    removeRecentSearch,
    clearRecentSearches,
    refreshData,
    triggerErrorDemo,
  } = useApp();

  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<ExploreFilters>(DEFAULT_FILTERS);
  const [filterOpen, setFilterOpen] = useState(false);

  const appliedIds = useMemo(() => new Set(applications.map((a) => a.internshipId)), [applications]);

  const activeFilterCount =
    (filters.arrangement !== 'All' ? 1 : 0) +
    (filters.minMatch > 0 ? 1 : 0) +
    (filters.sortBy !== 'match' ? 1 : 0) +
    (filters.savedOnly ? 1 : 0);

  const filteredList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return internships
      .filter((item) => {
        if (filters.category !== 'All' && item.category !== filters.category) return false;
        if (filters.arrangement !== 'All' && item.arrangement !== filters.arrangement) return false;
        if (filters.savedOnly && !savedIds.includes(item.id)) return false;
        const match = matchMap[item.id]?.overall ?? 0;
        if (match < filters.minMatch) return false;
        if (q) {
          const comp = companies[item.companyId];
          const haystack = [
            item.title,
            comp?.name ?? '',
            item.location,
            item.arrangement,
            ...item.requiredSkills,
            item.category,
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'match') {
          return (matchMap[b.id]?.overall ?? 0) - (matchMap[a.id]?.overall ?? 0);
        }
        if (filters.sortBy === 'deadline') {
          return a.daysLeft - b.daysLeft;
        }
        return (b.isRecent ? 1 : 0) - (a.isRecent ? 1 : 0);
      });
  }, [companies, filters, internships, matchMap, query, savedIds]);

  const resetAll = () => {
    setQuery('');
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <PullToRefreshArea onRefresh={refreshData}>
      {/* Frosted Sticky Discovery Header */}
      <div
        className="glass-panel"
        style={{
          borderTop: 'none',
          borderLeft: 'none',
          borderRight: 'none',
          borderBottom: '1px solid var(--glass-border-subtle)',
          padding: '16px 16px 14px',
          position: 'sticky',
          top: 0,
          zIndex: 25,
          boxShadow: '0 6px 20px rgba(52, 73, 94, 0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <div>
            <h1 className="font-brand" style={{ fontSize: '20px', color: 'var(--charcoal)' }}>
              Explore Internships
            </h1>
            <p style={{ fontSize: '12px', color: 'var(--soft-gray)' }}>
              {filteredList.length} {filteredList.length === 1 ? 'opportunity' : 'opportunities'} ranked by match
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFilters((f) => ({ ...f, savedOnly: !f.savedOnly }))}
            aria-pressed={filters.savedOnly}
            className={filters.savedOnly ? undefined : 'neu-raised'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '7px 12px',
              borderRadius: 'var(--radius-full)',
              border: `1px solid ${filters.savedOnly ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.9)'}`,
              backgroundColor: filters.savedOnly ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
              color: filters.savedOnly ? 'var(--pure-white)' : 'var(--deep-storm-blue)',
              boxShadow: filters.savedOnly ? '0 4px 12px rgba(52, 73, 94, 0.22)' : undefined,
              fontSize: '12px',
              fontWeight: 600,
            }}
          >
            <Bookmark size={13} fill={filters.savedOnly ? 'currentColor' : 'none'} />
            Saved ({savedIds.length})
          </button>
        </div>

        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmitSearch={addRecentSearch}
          recentSearches={recentSearches}
          suggestedKeywords={SUGGESTED_KEYWORDS}
          onRemoveRecent={removeRecentSearch}
          onClearRecent={clearRecentSearches}
          rightFilterButton={
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              aria-label="Open filters and sorting"
              className={activeFilterCount > 0 ? undefined : 'neu-raised'}
              style={{
                minWidth: 46,
                height: 46,
                borderRadius: 'var(--radius-md)',
                backgroundColor: activeFilterCount > 0 ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                color: activeFilterCount > 0 ? 'var(--pure-white)' : 'var(--deep-storm-blue)',
                border: `1px solid ${activeFilterCount > 0 ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.9)'}`,
                boxShadow: activeFilterCount > 0 ? '0 4px 14px rgba(52, 73, 94, 0.22)' : undefined,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <SlidersHorizontal size={18} />
              {activeFilterCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: 7,
                    right: 7,
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    backgroundColor: 'var(--pure-white)',
                  }}
                />
              )}
            </button>
          }
        />

        {/* Tactile Neumorphic Category Navigation */}
        <div
          className="hide-scrollbar"
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            marginTop: '12px',
            padding: '2px 2px 4px',
          }}
        >
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilters((f) => ({ ...f, category: cat }))}
                className={active ? undefined : 'neu-raised'}
                style={{
                  padding: '7px 13px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: active ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                  color: active ? 'var(--pure-white)' : 'var(--muted-blue)',
                  border: `1px solid ${active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.88)'}`,
                  boxShadow: active ? '0 4px 12px rgba(52, 73, 94, 0.22)' : undefined,
                  fontSize: '12px',
                  fontWeight: active ? 600 : 500,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results List */}
      <div className="screen-pad" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {hasError ? (
          <ErrorState
            onRetry={() => {
              triggerErrorDemo(false);
              refreshData();
            }}
          />
        ) : isLoadingSkeleton ? (
          <>
            <InternshipCardSkeleton />
            <InternshipCardSkeleton />
            <InternshipCardSkeleton />
          </>
        ) : filteredList.length === 0 ? (
          <EmptyState
            kind="search"
            title={filters.savedOnly ? 'No Saved Internships Yet' : 'No Matching Internships Found'}
            description={
              filters.savedOnly
                ? 'Bookmark internships you want to revisit or compare before applying.'
                : 'Try clearing a filter or searching with broader skill keywords like React, Figma, or Remote.'
            }
            actionLabel="Reset Filters & Search"
            onAction={resetAll}
          />
        ) : (
          filteredList.map((item) => (
            <InternshipCard
              key={item.id}
              internship={item}
              company={companies[item.companyId]}
              matchPercentage={matchMap[item.id]?.overall ?? 80}
              saved={savedIds.includes(item.id)}
              applied={appliedIds.has(item.id)}
              onToggleSave={() => toggleSave(item.id)}
              onPress={() => openSubView({ type: 'internship-details', internshipId: item.id })}
              onPressMatch={() => openSubView({ type: 'match-analysis', internshipId: item.id })}
            />
          ))
        )}
      </div>

      {/* Neumorphic Controls inside Frosted Filter & Sort Bottom Sheet */}
      <BottomSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="Filter & Sort Internships"
        subtitle="Refine results by work style and match fit"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--charcoal)', marginBottom: '8px' }}>
              Sort By
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {[
                { id: 'match', label: 'Best Match' },
                { id: 'deadline', label: 'Deadline Soon' },
                { id: 'recent', label: 'Newest' },
              ].map((opt) => {
                const active = filters.sortBy === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, sortBy: opt.id as ExploreFilters['sortBy'] }))}
                    className={active ? undefined : 'neu-raised'}
                    style={{
                      padding: '10px 6px',
                      borderRadius: 'var(--radius-sm)',
                      border: `1.5px solid ${active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.85)'}`,
                      backgroundColor: active ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                      color: active ? 'var(--pure-white)' : 'var(--charcoal)',
                      boxShadow: active ? '0 4px 12px rgba(52, 73, 94, 0.2)' : undefined,
                      fontSize: '12px',
                      fontWeight: active ? 600 : 500,
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--charcoal)', marginBottom: '8px' }}>
              Work Arrangement
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {(['All', 'Remote', 'Hybrid', 'On-site'] as const).map((arr) => {
                const active = filters.arrangement === arr;
                return (
                  <button
                    key={arr}
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, arrangement: arr as WorkArrangement | 'All' }))}
                    className={active ? undefined : 'neu-raised'}
                    style={{
                      padding: '10px 4px',
                      borderRadius: 'var(--radius-sm)',
                      border: `1.5px solid ${active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.85)'}`,
                      backgroundColor: active ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                      color: active ? 'var(--pure-white)' : 'var(--charcoal)',
                      boxShadow: active ? '0 4px 12px rgba(52, 73, 94, 0.2)' : undefined,
                      fontSize: '12px',
                      fontWeight: active ? 600 : 500,
                    }}
                  >
                    {arr}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--charcoal)', marginBottom: '8px' }}>
              Minimum Qualification Match
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {[0, 60, 75, 85].map((minVal) => {
                const active = filters.minMatch === minVal;
                return (
                  <button
                    key={minVal}
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, minMatch: minVal }))}
                    className={active ? undefined : 'neu-raised'}
                    style={{
                      padding: '10px 4px',
                      borderRadius: 'var(--radius-sm)',
                      border: `1.5px solid ${active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.85)'}`,
                      backgroundColor: active ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                      color: active ? 'var(--pure-white)' : 'var(--charcoal)',
                      boxShadow: active ? '0 4px 12px rgba(52, 73, 94, 0.2)' : undefined,
                      fontSize: '12px',
                      fontWeight: active ? 600 : 500,
                    }}
                  >
                    {minVal === 0 ? 'Any' : `${minVal}%+`}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
            <Button variant="outline" fullWidth onClick={resetAll}>
              Reset
            </Button>
            <Button variant="primary" fullWidth onClick={() => setFilterOpen(false)}>
              Show {filteredList.length} Results
            </Button>
          </div>
        </div>
      </BottomSheet>
    </PullToRefreshArea>
  );
};
