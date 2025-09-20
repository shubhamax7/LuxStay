import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Wifi, 
  Car, 
  UtensilsCrossed, 
  Waves, 
  Sparkles, 
  Dumbbell, 
  Shirt, 
  Clock,
  Phone,
  CreditCard,
  Shield,
  MapPin
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const services = [
    {
      icon: Wifi,
      title: 'Free WiFi',
      description: 'High-speed internet access throughout the hotel'
    },
    {
      icon: Car,
      title: 'Valet Parking',
      description: 'Complimentary valet parking service for all guests'
    },
    {
      icon: Clock,
      title: '24/7 Room Service',
      description: 'Round-the-clock dining and service at your convenience'
    },
    {
      icon: Waves,
      title: 'Swimming Pool',
      description: 'Infinity pool with stunning city views'
    },
    {
      icon: Sparkles,
      title: 'Luxury Spa',
      description: 'Full-service spa with premium treatments and therapies'
    },
    {
      icon: Dumbbell,
      title: 'Fitness Center',
      description: 'State-of-the-art gym equipment and personal trainers'
    },
    {
      icon: Shirt,
      title: 'Laundry Service',
      description: 'Same-day dry cleaning and laundry service'
    },
    {
      icon: UtensilsCrossed,
      title: 'Fine Dining',
      description: 'Multiple restaurants featuring world-class cuisine'
    },
    {
      icon: Phone,
      title: 'Concierge Service',
      description: 'Personalized assistance for all your needs'
    },
    {
      icon: CreditCard,
      title: 'Business Center',
      description: 'Fully equipped facilities for business travelers'
    },
    {
      icon: Shield,
      title: '24/7 Security',
      description: 'Professional security team ensuring your safety'
    },
    {
      icon: MapPin,
      title: 'Airport Transfer',
      description: 'Complimentary luxury transportation to/from airport'
    },
    {
      icon: Clock,
      title: 'Check-in / Check-out',
      description: 'Check-in: 3:00 PM | Check-out: 12:00 PM | Early/Late requests available'
    }
  ];

  return (
    <section id="services" className="py-24 bg-muted/20" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Premium Services & Amenities
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience exceptional service and world-class amenities designed to make your stay unforgettable
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <Card className="hover-elevate h-full text-center p-6">
                <CardHeader className="pb-4">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-primary/10 rounded-full">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <CardTitle className="text-lg font-semibold text-foreground">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-2xl p-8">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
              Available 24/7
            </h3>
            <p className="text-muted-foreground mb-6">
              Our dedicated team is always at your service to ensure your comfort and satisfaction
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>•</span>
                <span>Concierge Available 24/7</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>•</span>
                <span>Multi-lingual Staff</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;