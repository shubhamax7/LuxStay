import Header from '../Header';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <div className="h-screen bg-background">
        <Header />
        <div className="pt-20 p-8">
          <div className="space-y-8">
            <div id="home" className="h-20 bg-muted rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground">Home Section</span>
            </div>
            <div id="about" className="h-20 bg-muted rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground">About Section</span>
            </div>
            <div id="rooms" className="h-20 bg-muted rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground">Rooms Section</span>
            </div>
            <div id="gallery" className="h-20 bg-muted rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground">Gallery Section</span>
            </div>
            <div id="services" className="h-20 bg-muted rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground">Services Section</span>
            </div>
            <div id="contact" className="h-20 bg-muted rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground">Contact Section</span>
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}