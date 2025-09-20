import AvailabilityChecker from '../AvailabilityChecker';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function AvailabilityCheckerExample() {
  return (
    <ThemeProvider>
      <div className="bg-background min-h-screen">
        <AvailabilityChecker />
      </div>
    </ThemeProvider>
  );
}