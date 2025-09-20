import Contact from '../Contact';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function ContactExample() {
  const handleSubmit = async (formData: any) => {
    console.log('Contact form submitted:', formData);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  return (
    <ThemeProvider>
      <div className="bg-background min-h-screen">
        <Contact onSubmit={handleSubmit} />
      </div>
    </ThemeProvider>
  );
}