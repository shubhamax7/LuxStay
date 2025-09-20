import Services from '../Services';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function ServicesExample() {
  return (
    <ThemeProvider>
      <div className="bg-background min-h-screen">
        <Services />
      </div>
    </ThemeProvider>
  );
}