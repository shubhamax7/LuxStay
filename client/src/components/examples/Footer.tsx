import Footer from '../Footer';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function FooterExample() {
  return (
    <ThemeProvider>
      <div className="bg-background min-h-screen flex flex-col justify-end">
        <div className="mb-8 p-8 bg-muted/20 text-center">
          <p className="text-muted-foreground">Page content would be above</p>
        </div>
        <Footer />
      </div>
    </ThemeProvider>
  );
}