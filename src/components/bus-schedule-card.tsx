import { ArrowRight, Clock, DollarSign, Wifi, Zap, Armchair, BusFront } from 'lucide-react';
import { format, intervalToDuration } from 'date-fns';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Schedule } from '@/lib/types';
import { routes, buses } from '@/lib/data';
import { Separator } from './ui/separator';

interface BusScheduleCardProps {
  schedule: Schedule;
}

const amenityIcons: { [key: string]: React.ReactNode } = {
    'WiFi': <Wifi className="w-4 h-4" />,
    'Restroom': <BusFront className="w-4 h-4" />,
    'Power Outlets': <Zap className="w-4 h-4" />,
    'Reclining Seats': <Armchair className="w-4 h-4" />,
};


const BusScheduleCard = ({ schedule }: BusScheduleCardProps) => {
  const route = routes.find((r) => r.id === schedule.routeId);
  const bus = buses.find((b) => b.id === schedule.busId);
  const { toast } = useToast();

  if (!route || !bus) {
    return null;
  }

  const duration = intervalToDuration({
    start: new Date(schedule.departureTime),
    end: new Date(schedule.arrivalTime),
  });
  
  const durationString = `${duration.hours || 0}h ${duration.minutes || 0}m`;
  
  const handleBooking = () => {
    toast({
        title: "Booking Feature",
        description: "The booking functionality is not yet implemented.",
    })
  }

  return (
    <Card className="flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="text-xl font-headline">{route.departureCity} to {route.arrivalCity}</CardTitle>
                <CardDescription>{bus.name}</CardDescription>
            </div>
            <Badge variant="secondary" className="whitespace-nowrap">{schedule.seatsAvailable} seats left</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-lg font-medium">
            <div className="text-center">
                <p className="text-sm text-muted-foreground">Depart</p>
                <p>{format(new Date(schedule.departureTime), 'p')}</p>
            </div>
            <div className="flex items-center text-muted-foreground">
                <Separator className="w-8" />
                <Clock className="w-4 h-4 mx-2" />
                <span className="text-xs">{durationString}</span>
                <Separator className="w-8" />
            </div>
            <div className="text-center">
                <p className="text-sm text-muted-foreground">Arrive</p>
                <p>{format(new Date(schedule.arrivalTime), 'p')}</p>
            </div>
        </div>
        
        <div className="flex items-center justify-center gap-4 pt-2">
            {bus.amenities.map(amenity => (
                <div key={amenity} className="flex items-center gap-1 text-muted-foreground" title={amenity}>
                    {amenityIcons[amenity] || null}
                    <span className="sr-only">{amenity}</span>
                </div>
            ))}
        </div>
        
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-secondary/30 p-4">
        <div className="flex items-baseline">
            <span className="text-2xl font-bold">${schedule.price.toFixed(2)}</span>
            <span className="text-sm text-muted-foreground">/seat</span>
        </div>
        <Button onClick={handleBooking} className="bg-accent hover:bg-accent/90">
            Book Now <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BusScheduleCard;
