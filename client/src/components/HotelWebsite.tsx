import { ThemeProvider } from '@/contexts/ThemeContext';
import { Toaster } from '@/components/ui/toaster';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import AvailabilityChecker from './AvailabilityChecker';
import RoomBooking from './RoomBooking';
import Gallery from './Gallery';
import Services from './Services';
import Contact from './Contact';
import Footer from './Footer';

const HotelWebsite = () => {
  // todo: remove mock functionality - replace with real booking system
  const handleBookRoom = (roomType: string) => {
    console.log(`Booking request for ${roomType}`);
    // Scroll to contact form for now
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // todo: remove mock functionality - replace with real contact form submission
  const handleContactSubmit = async (formData: any) => {
    console.log('Contact form submitted:', formData);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <About />
          <AvailabilityChecker />
          <RoomBooking onBookRoom={handleBookRoom} />
          <Gallery />
          <Services />
          <Contact onSubmit={handleContactSubmit} />
        </main>
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
};

export default HotelWebsite;