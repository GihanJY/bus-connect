'use client';

import { useState } from 'react';
import { ArrowRight, Bus, CalendarDays, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DatePicker } from '@/components/ui/date-picker';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { uniqueArrivalCities, uniqueDepartureCities } from '@/lib/data';
import type { SearchCriteria } from '@/lib/types';

interface BusSearchFormProps {
  onSearch: (criteria: SearchCriteria) => void;
}

const BusSearchForm = ({ onSearch }: BusSearchFormProps) => {
  const [departureCity, setDepartureCity] = useState<string>('');
  const [arrivalCity, setArrivalCity] = useState<string>('');
  const [travelDate, setTravelDate] = useState<Date | undefined>(new Date());
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!departureCity || !arrivalCity || !travelDate) {
      toast({
        title: 'Incomplete Search',
        description: 'Please select a departure city, arrival city, and a travel date.',
        variant: 'destructive',
      });
      return;
    }
    if(departureCity === arrivalCity) {
      toast({
        title: 'Invalid Route',
        description: 'Departure and arrival cities cannot be the same.',
        variant: 'destructive',
      });
      return;
    }
    onSearch({ departureCity, arrivalCity, travelDate });
  };

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bus className="w-6 h-6 text-primary" />
          <span>Search Buses</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
        >
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              From
            </label>
            <Select value={departureCity} onValueChange={setDepartureCity}>
              <SelectTrigger>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <SelectValue placeholder="Departure City" />
                </div>
              </SelectTrigger>
              <SelectContent>
                {uniqueDepartureCities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              To
            </label>
            <Select value={arrivalCity} onValueChange={setArrivalCity}>
              <SelectTrigger>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <SelectValue placeholder="Arrival City" />
                </div>
              </SelectTrigger>
              <SelectContent>
                {uniqueArrivalCities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              Date
            </label>
            <DatePicker date={travelDate} setDate={setTravelDate} />
          </div>

          <Button type="submit" className="w-full md:col-span-1">
            Search
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default BusSearchForm;
