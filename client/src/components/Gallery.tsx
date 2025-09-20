import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Import gallery images
import poolImage from '@assets/generated_images/Hotel_pool_luxury_amenity_c0bd4250.png';
import spaImage from '@assets/generated_images/Hotel_spa_wellness_center_fa7c0c18.png';
import restaurantImage from '@assets/generated_images/Hotel_restaurant_fine_dining_eab59410.png';
import gymImage from '@assets/generated_images/Hotel_gym_fitness_center_db179f30.png';
import singleRoomImage from '@assets/generated_images/Single_hotel_room_luxury_ebc5bb66.png';
import suiteImage from '@assets/generated_images/Hotel_suite_premium_interior_4886d78a.png';
import dualRoomImage from '@assets/generated_images/Dual_hotel_room_modern_fbed0b47.png';
import deluxeImage from '@assets/generated_images/Deluxe_suite_opulent_design_1be67153.png';

interface GalleryProps {
  className?: string;
}

const Gallery = ({ className = '' }: GalleryProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    { src: poolImage, alt: 'Luxury Swimming Pool', category: 'Amenities' },
    { src: spaImage, alt: 'Premium Spa & Wellness Center', category: 'Wellness' },
    { src: restaurantImage, alt: 'Fine Dining Restaurant', category: 'Dining' },
    { src: gymImage, alt: 'Modern Fitness Center', category: 'Fitness' },
    { src: singleRoomImage, alt: 'Single Room Elegance', category: 'Rooms' },
    { src: suiteImage, alt: 'Luxury Suite Living Area', category: 'Rooms' },
    { src: dualRoomImage, alt: 'Dual Room Contemporary Design', category: 'Rooms' },
    { src: deluxeImage, alt: 'Deluxe Suite Ultimate Luxury', category: 'Rooms' }
  ];

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    if (direction === 'prev') {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    } else {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <>
      <section id="gallery" className={`py-24 bg-background ${className}`} ref={ref}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Hotel Gallery
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the elegance and luxury that awaits you at every corner of Luxe Haven Hotel
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative group cursor-pointer overflow-hidden rounded-lg ${
                  index === 0 || index === 3 || index === 6 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onClick={() => openLightbox(index)}
                    data-testid={`gallery-image-${index}`}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-white text-center">
                      <div className="text-sm font-medium mb-1">{image.category}</div>
                      <div className="text-xs">{image.alt}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <div className="relative max-w-7xl max-h-full p-4" onClick={(e) => e.stopPropagation()}>
            <Button
              variant="ghost"
              size="icon"
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
              data-testid="button-close-lightbox"
            >
              <X className="h-6 w-6" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigateImage('prev')}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
              data-testid="button-prev-image"
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigateImage('next')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
              data-testid="button-next-image"
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            <motion.img
              key={selectedImage}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              className="max-w-full max-h-full object-contain"
            />

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-center">
              <div className="font-medium">{galleryImages[selectedImage].alt}</div>
              <div className="text-sm text-white/70">
                {selectedImage + 1} of {galleryImages.length}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Gallery;