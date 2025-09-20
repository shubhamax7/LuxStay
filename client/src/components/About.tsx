import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="about" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8">
            About Luxe Haven
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-left"
            >
              <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                Since 1985, Luxe Haven Hotel has been synonymous with exceptional hospitality and timeless elegance. 
                Our commitment to creating unforgettable experiences has made us a preferred destination for discerning 
                travelers from around the world.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                Nestled in the heart of the city, we offer an oasis of tranquility and sophistication. Every detail 
                has been carefully curated to provide our guests with unparalleled comfort, from our meticulously 
                designed rooms to our world-class amenities.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Experience the perfect blend of modern luxury and warm hospitality that has defined Luxe Haven for 
                generations. We don't just provide accommodation; we create memories that last a lifetime.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-8"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-primary font-serif mb-2">38+</div>
                <div className="text-sm text-muted-foreground">Years of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary font-serif mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Luxury Rooms & Suites</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary font-serif mb-2">50k+</div>
                <div className="text-sm text-muted-foreground">Happy Guests</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary font-serif mb-2">25+</div>
                <div className="text-sm text-muted-foreground">Premium Amenities</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;