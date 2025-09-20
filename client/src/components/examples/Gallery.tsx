import Gallery from '../Gallery';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function GalleryExample() {
  return (
    <ThemeProvider>
      <div className="bg-background min-h-screen">
        <Gallery />
      </div>
    </ThemeProvider>
  );
}