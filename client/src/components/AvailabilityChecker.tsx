import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  Calendar,
  Users,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  IndianRupee
} from 'lucide-react';

interface AvailabilityForm {
  checkIn: string;
  checkOut: string;
  roomType: string;
  guests: string;
}

interface AvailabilityResult {
  roomType: string;
  available: boolean;
  price: string;
  roomsLeft?: number;
}

const AvailabilityChecker = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const { toast } = useToast();
  const [isChecking, setIsChecking] = useState(false);
  const [availabilityResults, setAvailabilityResults] = useState<AvailabilityResult[] | null>(null);

  const [formData, setFormData] = useState<AvailabilityForm>({
    checkIn: '',
    checkOut: '',
    roomType: '',
    guests: ''
  });

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0];

  const handleInputChange = (field: keyof AvailabilityForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const roomTypes = [
    { value: 'single', label: 'Single Room', basePrice: '₹8,500' },
    { value: 'dual', label: 'Dual Room', basePrice: '₹14,200' },
    { value: 'suite', label: 'Suite', basePrice: '₹25,500' },
    { value: 'deluxe', label: 'Deluxe', basePrice: '₹42,500' }
  ];

  const guestOptions = Array.from({ length: 8 }, (_, i) => ({
    value: (i + 1).toString(),
    label: i + 1 === 1 ? '1 Guest' : `${i + 1} Guests`
  }));

  const checkAvailability = async () => {
    if (!formData.checkIn || !formData.checkOut || !formData.roomType || !formData.guests) {
      toast({
        title: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    const checkInDate = new Date(formData.checkIn);
    const checkOutDate = new Date(formData.checkOut);

    if (checkInDate >= checkOutDate) {
      toast({
        title: "Invalid dates",
        description: "Check-out date must be after check-in date",
        variant: "destructive"
      });
      return;
    }

    setIsChecking(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock availability logic based on room type and dates
      const selectedRoom = roomTypes.find(room => room.value === formData.roomType);
      const isWeekend = checkInDate.getDay() === 0 || checkInDate.getDay() === 6;
      const daysDiff = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 3600 * 24));
      
      // Simulate different availability scenarios
      const random = Math.random();
      const available = formData.roomType === 'deluxe' ? random > 0.3 : random > 0.2;
      const roomsLeft = available ? Math.floor(Math.random() * 5) + 1 : 0;
      
      // Calculate mock pricing with weekend/length adjustments
      const basePriceNum = parseInt(selectedRoom!.basePrice.replace(/[₹,]/g, ''));
      const adjustedPrice = Math.round(basePriceNum * (isWeekend ? 1.2 : 1) * (daysDiff > 3 ? 0.9 : 1));
      
      const result: AvailabilityResult = {
        roomType: selectedRoom!.label,
        available,
        price: `₹${adjustedPrice.toLocaleString('en-IN')}`,
        roomsLeft: available ? roomsLeft : undefined
      };

      setAvailabilityResults([result]);

      if (available) {
        toast({
          title: "Great news!",
          description: `${selectedRoom!.label} is available for your dates`
        });
      } else {
        toast({
          title: "Room not available",
          description: "Please try different dates or room type",
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Error checking availability",
        description: "Please try again later",
        variant: "destructive"
      });
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/20" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Check Availability
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find the perfect room for your stay. Enter your dates and preferences to check real-time availability
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="p-6 md:p-8">
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center gap-2 text-xl">
                <Search className="h-5 w-5 text-primary" />
                Search Available Rooms
              </CardTitle>
            </CardHeader>
            
            <CardContent className="pt-0">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="checkin" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Check-in Date
                  </Label>
                  <Input
                    id="checkin"
                    type="date"
                    value={formData.checkIn}
                    min={today}
                    onChange={(e) => handleInputChange('checkIn', e.target.value)}
                    data-testid="input-checkin-date"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="checkout" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Check-out Date
                  </Label>
                  <Input
                    id="checkout"
                    type="date"
                    value={formData.checkOut}
                    min={formData.checkIn || today}
                    onChange={(e) => handleInputChange('checkOut', e.target.value)}
                    data-testid="input-checkout-date"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Room Type
                  </Label>
                  <Select value={formData.roomType} onValueChange={(value) => handleInputChange('roomType', value)}>
                    <SelectTrigger data-testid="select-room-type">
                      <SelectValue placeholder="Select room type" />
                    </SelectTrigger>
                    <SelectContent>
                      {roomTypes.map((room) => (
                        <SelectItem key={room.value} value={room.value}>
                          {room.label} - {room.basePrice}/night
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Number of Guests
                  </Label>
                  <Select value={formData.guests} onValueChange={(value) => handleInputChange('guests', value)}>
                    <SelectTrigger data-testid="select-guests">
                      <SelectValue placeholder="Select guests" />
                    </SelectTrigger>
                    <SelectContent>
                      {guestOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button
                onClick={checkAvailability}
                disabled={isChecking}
                className="w-full md:w-auto px-8"
                data-testid="button-check-availability"
              >
                {isChecking ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-primary-foreground/20 border-t-primary-foreground rounded-full animate-spin" />
                    Checking Availability...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Search className="h-4 w-4" />
                    Check Availability
                  </div>
                )}
              </Button>

              {/* Availability Results */}
              {availabilityResults && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-8 p-6 bg-muted/50 rounded-lg"
                >
                  <h3 className="font-semibold text-lg mb-4">Availability Results</h3>
                  {availabilityResults.map((result, index) => (
                    <Card key={index} className={`${result.available ? 'border-green-200 bg-green-50 dark:bg-green-950/20' : 'border-red-200 bg-red-50 dark:bg-red-950/20'}`}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            {result.available ? (
                              <CheckCircle className="h-6 w-6 text-green-600" />
                            ) : (
                              <XCircle className="h-6 w-6 text-red-600" />
                            )}
                            <div>
                              <div className="font-semibold text-foreground">{result.roomType}</div>
                              <div className="text-sm text-muted-foreground">
                                {formData.guests} {parseInt(formData.guests) === 1 ? 'guest' : 'guests'} • {formData.checkIn} to {formData.checkOut}
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            {result.available ? (
                              <div>
                                <div className="flex items-center gap-1 text-lg font-bold text-foreground">
                                  <IndianRupee className="h-4 w-4" />
                                  {result.price}
                                  <span className="text-sm font-normal text-muted-foreground">/night</span>
                                </div>
                                {result.roomsLeft && (
                                  <Badge variant="secondary" className="text-xs">
                                    Only {result.roomsLeft} room{result.roomsLeft > 1 ? 's' : ''} left
                                  </Badge>
                                )}
                              </div>
                            ) : (
                              <Badge variant="destructive">Not Available</Badge>
                            )}
                          </div>
                        </div>
                        
                        {result.available && (
                          <div className="mt-4 pt-4 border-t">
                            <Button 
                              className="w-full"
                              onClick={() => {
                                console.log('Booking room:', result.roomType);
                                const element = document.getElementById('contact');
                                if (element) element.scrollIntoView({ behavior: 'smooth' });
                              }}
                              data-testid="button-book-available-room"
                            >
                              Book Now - {result.roomType}
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default AvailabilityChecker;