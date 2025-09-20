import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Wifi, Tv, Coffee, Car, Utensils, Bath, Wind } from 'lucide-react';

// Import room images
import singleRoomImage from '@assets/generated_images/Single_hotel_room_luxury_ebc5bb66.png';
import dualRoomImage from '@assets/generated_images/Dual_hotel_room_modern_fbed0b47.png';
import suiteImage from '@assets/generated_images/Hotel_suite_premium_interior_4886d78a.png';
import deluxeImage from '@assets/generated_images/Deluxe_suite_opulent_design_1be67153.png';

interface RoomBookingProps {
  onBookRoom?: (roomType: string) => void;
}

const RoomBooking = ({ onBookRoom }: RoomBookingProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const handleBookRoom = (roomType: string) => {
    if (onBookRoom) {
      onBookRoom(roomType);
    } else {
      console.log(`Booking ${roomType} room`);
      // Scroll to contact form
      const element = document.getElementById('contact');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const rooms = [
    {
      type: 'Single Room',
      image: singleRoomImage,
      price: '₹8,500',
      originalPrice: '₹10,000',
      description: 'Perfect for business travelers and solo adventurers',
      features: [
        { icon: Wind, text: 'AC' },
        { icon: Tv, text: '55" Smart TV' },
        { icon: Wifi, text: 'Free WiFi' },
        { icon: Coffee, text: 'Breakfast Included' },
        { icon: Bath, text: 'Premium Bathroom' }
      ],
      amenities: ['Queen Bed', 'City View', 'Work Desk', 'Mini Bar', 'Safe']
    },
    {
      type: 'Dual Room',
      image: dualRoomImage,
      price: '₹14,200',
      originalPrice: '₹16,800',
      description: 'Ideal for friends, colleagues, or family stays',
      features: [
        { icon: Wind, text: 'AC' },
        { icon: Tv, text: '2x 55" Smart TV' },
        { icon: Wifi, text: 'Free WiFi' },
        { icon: Coffee, text: 'Breakfast Included' },
        { icon: Bath, text: 'Premium Bathroom' }
      ],
      amenities: ['2 Queen Beds', 'City View', '2 Work Desks', 'Mini Bar', 'Safe'],
      popular: true
    },
    {
      type: 'Suite',
      image: suiteImage,
      price: '₹25,500',
      originalPrice: '₹30,000',
      description: 'Spacious luxury with separate living area',
      features: [
        { icon: Wind, text: 'Climate Control' },
        { icon: Tv, text: '65" Smart TV' },
        { icon: Wifi, text: 'Premium WiFi' },
        { icon: Utensils, text: 'Room Service' },
        { icon: Bath, text: 'Marble Bathroom' }
      ],
      amenities: ['King Bed', 'Living Room', 'Dining Area', 'Premium Mini Bar', 'Butler Service']
    },
    {
      type: 'Deluxe',
      image: deluxeImage,
      price: '₹42,500',
      originalPrice: '₹50,000',
      description: 'Ultimate luxury with panoramic views and premium amenities',
      features: [
        { icon: Wind, text: 'Smart Climate' },
        { icon: Tv, text: '75" Smart TV' },
        { icon: Wifi, text: 'VIP WiFi' },
        { icon: Utensils, text: 'Private Chef' },
        { icon: Car, text: 'Valet Parking' }
      ],
      amenities: ['King Bed', 'Separate Living Room', 'Private Balcony', 'Jacuzzi', 'Concierge Service'],
      luxury: true
    }
  ];

  return (
    <section id="rooms" className="py-24 bg-muted/20" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Luxury Accommodations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our carefully designed rooms and suites, each offering premium comfort and modern amenities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.type}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden hover-elevate h-full">
                <div className="relative">
                  <img
                    src={room.image}
                    alt={`${room.type} at Luxe Haven Hotel`}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {room.popular && (
                      <Badge className="bg-accent text-accent-foreground">
                        Most Popular
                      </Badge>
                    )}
                    {room.luxury && (
                      <Badge className="bg-primary text-primary-foreground">
                        Ultimate Luxury
                      </Badge>
                    )}
                  </div>
                </div>
                
                <CardHeader className="pb-3">
                  <CardTitle className="flex justify-between items-start">
                    <span className="font-serif text-xl">{room.type}</span>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {room.price}
                        <span className="text-sm text-muted-foreground font-normal">/night</span>
                      </div>
                      <div className="text-sm text-muted-foreground line-through">
                        {room.originalPrice}
                      </div>
                    </div>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{room.description}</p>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {room.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-1 text-xs text-muted-foreground">
                        <feature.icon className="h-3 w-3" />
                        <span>{feature.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium text-foreground">Room Features:</div>
                    <div className="flex flex-wrap gap-1">
                      {room.amenities.slice(0, 3).map((amenity, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                      {room.amenities.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{room.amenities.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Button
                    onClick={() => handleBookRoom(room.type)}
                    className="w-full"
                    data-testid={`button-book-${room.type.toLowerCase().replace(' ', '-')}`}
                  >
                    Book {room.type}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-muted-foreground mb-4">
            All rates include complimentary breakfast, WiFi, and access to hotel amenities
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <span>✓ 24/7 Room Service</span>
            <span>✓ Concierge Support</span>
            <span>✓ Free Cancellation</span>
            <span>✓ Best Price Guarantee</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RoomBooking;