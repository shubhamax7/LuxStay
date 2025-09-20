import Hero from '../Hero';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function HeroExample() {
  const handleBookNow = () => {
    console.log('Book Now clicked from Hero');
  };

  return (
    <ThemeProvider>
      <div className="bg-background">
        <Hero onBookNow={handleBookNow} />
      </div>
    </ThemeProvider>
  );
}