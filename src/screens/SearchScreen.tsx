import React, { useMemo, useState } from 'react';
import { Bookmark, MessageCircle, SlidersHorizontal, Sparkles } from 'lucide-react';
import { BottomSheet } from '../components/ui/BottomSheet';
import { Button } from '../components/ui/Button';
import { CompanyCard } from '../components/ui/CompanyCard';
import { EmptyState, ErrorState } from '../components/ui/EmptyState';
import { InternshipCard } from '../components/ui/InternshipCard';
import { PullToRefreshArea } from '../components/ui/Navigation';
import { SearchBar } from '../components/ui/SearchBar';
import { InternshipCardSkeleton } from '../components/ui/Skeleton';
import { VerifiedBadge } from '../components/ui/VerifiedBadge';
import { useApp } from '../context/AppContext';
import { SUGGESTED_KEYWORDS } from '../data/mockData';
import { ExploreFilters, InternshipCategory, WorkArrangement } from '../types';

type SearchTab = 'roles' | 'people' | 'companies';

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

export const SearchScreen: React.FC = () => {
  const {
    tempProfiles,
    internships,
    companies,
    matchMap,
    savedIds,
    applications,
    recentSearches,
    followingIds,
    isLoadingSkeleton,
    hasError,
    addRecentSearch,
    removeRecentSearch,
    clearRecentSearches,
    toggleSave,
    toggleFollow,
    openSubView,
    openChatWithProfile,
    refreshData,
    triggerErrorDemo,
  } = useApp();

  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<SearchTab>('roles');
  const [filters, setFilters] = useState<ExploreFilters>(DEFAULT_FILTERS);
  const [filterOpen, setFilterOpen] = useState(false);

  const appliedIds = useMemo(() => new Set(applications.map((a) => a.internshipId)), [applications]);
  const companyList = useMemo(() => Object.values(companies), [companies]);

  const activeFilterCount =
    (filters.arrangement !== 'All' ? 1 : 0) +
    (filters.minMatch > 0 ? 1 : 0) +
    (filters.sortBy !== 'match' ? 1 : 0) +
    (filters.savedOnly ? 1 : 0);

  const q = query.trim().toLowerCase();

  const matchedRoles = useMemo(() => {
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
  }, [companies, filters, internships, matchMap, q, savedIds]);

  const matchedPeople = useMemo(() => {
    if (!q) return tempProfiles;
    return tempProfiles.filter((p) =>
      [p.name, p.handle, p.role, p.organization, p.bio].join(' ').toLowerCase().includes(q)
    );
  }, [q, tempProfiles]);

  const matchedCompanies = useMemo(() => {
    if (!q) return companyList;
    return companyList.filter((c) =>
      [c.name, c.industry, c.headquarters, c.overview].join(' ').toLowerCase().includes(q)
    );
  }, [companyList, q]);

  const resetAll = () => {
    setQuery('');
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <PullToRefreshArea onRefresh={refreshData}>
      {/* Frosted Sticky Search Header */}
      <div
        className="glass-panel"
        style={{
          borderTop: 'none',
          borderLeft: 'none',
          borderRight: 'none',
          borderBottom: '1px solid var(--glass-border-subtle)',
          padding: '16px 16px 12px',
          position: 'sticky',
          top: 0,
          zIndex: 25,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '11px' }}>
          <h1 className="font-brand" style={{ fontSize: '20px', color: 'var(--charcoal)' }}>
            Search
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            <button
              type="button"
              onClick={() => openSubView({ type: 'ai-matcher' })}
              className="neu-raised"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 11px',
                borderRadius: 'var(--radius-full)',
                color: 'var(--deep-storm-blue)',
                fontSize: '12px',
                fontWeight: 600,
              }}
            >
              <Sparkles size={13} />
              AI Match
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('roles');
                setFilters((f) => ({ ...f, savedOnly: !f.savedOnly }));
              }}
              aria-pressed={filters.savedOnly}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 11px',
                borderRadius: 'var(--radius-full)',
                border: `1px solid ${filters.savedOnly ? 'var(--deep-storm-blue)' : 'var(--mist-gray)'}`,
                backgroundColor: filters.savedOnly ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.75)',
                color: filters.savedOnly ? 'var(--pure-white)' : 'var(--deep-storm-blue)',
                fontSize: '12px',
                fontWeight: 500,
              }}
            >
              <Bookmark size={13} fill={filters.savedOnly ? 'currentColor' : 'none'} />
              Saved ({savedIds.length})
            </button>
          </div>
        </div>

        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmitSearch={addRecentSearch}
          placeholder="Search roles, @handles, skills, or companies..."
          recentSearches={recentSearches}
          suggestedKeywords={[...SUGGESTED_KEYWORDS, '@elenavance_vl']}
          onRemoveRecent={removeRecentSearch}
          onClearRecent={clearRecentSearches}
          rightFilterButton={
            tab === 'roles' ? (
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
            ) : undefined
          }
        />

        {/* Clean 3-Column Segmented Switch */}
        <div
          className="neu-inset"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '4px',
            padding: '4px',
            borderRadius: 'var(--radius-md)',
            marginTop: '11px',
          }}
        >
          {[
            { id: 'roles', label: `Internships (${matchedRoles.length})` },
            { id: 'people', label: `People (${matchedPeople.length})` },
            { id: 'companies', label: `Companies (${matchedCompanies.length})` },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as SearchTab)}
                style={{
                  padding: '7px 4px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: active ? 'var(--pure-white)' : 'transparent',
                  color: active ? 'var(--deep-storm-blue)' : 'var(--soft-gray)',
                  boxShadow: active ? 'var(--shadow-xs)' : 'none',
                  fontSize: '11.5px',
                  fontWeight: active ? 600 : 500,
                  transition: 'all 0.16s ease',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Category Pills (Internships only) */}
        {tab === 'roles' && (
          <div
            className="hide-scrollbar"
            style={{
              display: 'flex',
              gap: '7px',
              overflowX: 'auto',
              marginTop: '10px',
              paddingBottom: '2px',
            }}
          >
            {CATEGORIES.map((cat) => {
              const active = filters.category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilters((f) => ({ ...f, category: cat }))}
                  style={{
                    padding: '5px 11px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.72)',
                    color: active ? 'var(--pure-white)' : 'var(--muted-blue)',
                    border: `1px solid ${active ? 'var(--deep-storm-blue)' : 'var(--mist-gray)'}`,
                    fontSize: '11.5px',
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
        )}
      </div>

      {/* Results Body */}
      <div className="screen-pad" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {tab === 'roles' && (
          <>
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
              </>
            ) : matchedRoles.length === 0 ? (
              <EmptyState
                kind="search"
                title={filters.savedOnly ? 'No Saved Internships Yet' : 'No Matching Internships Found'}
                description={
                  filters.savedOnly
                    ? 'Bookmark internships you want to revisit or compare before applying.'
                    : 'Try clearing a filter or searching broader keywords like React, Figma, or Remote.'
                }
                actionLabel="Reset Filters & Search"
                onAction={resetAll}
              />
            ) : (
              matchedRoles.map((item) => (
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
          </>
        )}

        {tab === 'people' &&
          (matchedPeople.length === 0 ? (
            <EmptyState
              kind="search"
              title="No People Found"
              description={`No verified profiles matched "${query}".`}
              actionLabel="Show All People"
              onAction={() => setQuery('')}
            />
          ) : (
            matchedPeople.map((person) => {
              const isFollowing = followingIds.includes(person.id);
              return (
                <div
                  key={person.id}
                  className="glass-card"
                  style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '11px' }}>
                    <button
                      type="button"
                      onClick={() => openSubView({ type: 'public-profile', profileId: person.id })}
                      aria-label={`View ${person.name}'s profile`}
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: '50%',
                        background: `linear-gradient(145deg, ${person.tone}, #273849)`,
                        color: 'var(--pure-white)',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        fontSize: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {person.initials}
                    </button>

                    <button
                      type="button"
                      onClick={() => openSubView({ type: 'public-profile', profileId: person.id })}
                      style={{ flex: 1, minWidth: 0, textAlign: 'left' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span style={{ fontSize: '14.5px', fontWeight: 700, color: 'var(--charcoal)' }}>
                          {person.name}
                        </span>
                        {person.verified && <VerifiedBadge size={15} />}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--muted-blue)' }}>
                        {person.handle} · {person.organization}
                      </div>
                      <p style={{ fontSize: '12.5px', color: 'var(--soft-gray)', marginTop: '4px', lineHeight: 1.45 }}>
                        {person.bio}
                      </p>
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', paddingLeft: '57px' }}>
                    <Button
                      variant={isFollowing ? 'outline' : 'primary'}
                      size="sm"
                      onClick={() => toggleFollow(person.id)}
                      style={{ minHeight: '34px', fontSize: '12px' }}
                    >
                      {isFollowing ? 'Following' : 'Follow'}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      leftIcon={<MessageCircle size={13} />}
                      onClick={() => openChatWithProfile(person.id)}
                      style={{ minHeight: '34px', fontSize: '12px' }}
                    >
                      Message
                    </Button>
                  </div>
                </div>
              );
            })
          ))}

        {tab === 'companies' &&
          (matchedCompanies.length === 0 ? (
            <EmptyState
              kind="search"
              title="No Companies Found"
              description={`No partner companies matched "${query}".`}
              actionLabel="Show All Companies"
              onAction={() => setQuery('')}
            />
          ) : (
            matchedCompanies.map((c) => <CompanyCard key={c.id} company={c} />)
          ))}
      </div>

      {/* Filter & Sort Bottom Sheet */}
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
              Show {matchedRoles.length} Results
            </Button>
          </div>
        </div>
      </BottomSheet>
    </PullToRefreshArea>
  );
};
