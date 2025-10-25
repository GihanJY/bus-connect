'use client';

import { useMemo } from 'react';
import { routes, schedules } from '@/lib/data';
import type { SearchCriteria } from '@/lib/types';
import BusScheduleCard from './bus-schedule-card';
import { isSameDay } from 'date-fns';

interface BusScheduleListProps {
  criteria: SearchCriteria;
}

const BusScheduleList = ({ criteria }: BusScheduleListProps) => {
  const filteredSchedules = useMemo(() => {
    const matchingRouteIds = routes
      .filter(
        (r) =>
          r.departureCity === criteria.departureCity &&
          r.arrivalCity === criteria.arrivalCity
      )
      .map((r) => r.id);

    if (matchingRouteIds.length === 0) {
      return [];
    }

    return schedules.filter(
      (s) =>
        matchingRouteIds.includes(s.routeId) &&
        isSameDay(new Date(s.departureTime), criteria.travelDate)
    );
  }, [criteria]);

  return (
    <div className="mt-12">
      <h2 className="text-3xl font-bold text-center mb-8 font-headline">
        Available Schedules
      </h2>
      {filteredSchedules.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSchedules.map((schedule) => (
            <BusScheduleCard key={schedule.id} schedule={schedule} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 px-6 bg-card rounded-lg shadow-sm">
          <p className="text-lg text-muted-foreground">
            No buses found for the selected route and date.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Please try a different search.
          </p>
        </div>
      )}
    </div>
  );
};

export default BusScheduleList;
