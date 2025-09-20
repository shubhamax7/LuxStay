import RoomBooking from '../RoomBooking';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function RoomBookingExample() {
  const handleBookRoom = (roomType: string) => {
    console.log(`Booking request for ${roomType}`);
  };

  return (
    <ThemeProvider>
      <div className="bg-background min-h-screen">
        <RoomBooking onBookRoom={handleBookRoom} />
      </div>
    </ThemeProvider>
  );
}