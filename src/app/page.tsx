'use client';

import { useState } from 'react';
import BusSearchForm from '@/components/bus-search-form';
import BusScheduleList from '@/components/bus-schedule-list';
import type { SearchCriteria } from '@/lib/types';

export default function Home() {
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(
    null
  );

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline tracking-tight">
          Find Your Next Journey
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Effortlessly search for bus tickets, compare prices, and book your
          trip with BusConnect.
        </p>
      </header>

      <BusSearchForm onSearch={setSearchCriteria} />

      {searchCriteria && <BusScheduleList criteria={searchCriteria} />}
    </div>
  );
}
