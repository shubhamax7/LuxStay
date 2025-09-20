import About from '../About';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function AboutExample() {
  return (
    <ThemeProvider>
      <div className="bg-background min-h-screen">
        <About />
      </div>
    </ThemeProvider>
  );
}