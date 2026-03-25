import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const GALLERY_IMAGES = [
  { id: 1, src: "gallery-1.png", alt: "Decking detail" },
  { id: 2, src: "gallery-2.png", alt: "Interior luxury" },
  { id: 3, src: "gallery-3.png", alt: "Boat in motion" },
  { id: 4, src: "gallery-4.png", alt: "Dashboard detail" },
];

export default function Series() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const heroImage = `${import.meta.env.BASE_URL}images/series-hero.png`;

  return (
    <div className="w-full flex flex-col min-h-screen bg-background">
      
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-end justify-center overflow-hidden bg-primary pt-24">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
        <div className="absolute inset-0 z-1 bg-navy-gradient" />
        
        <div className="relative z-10 text-center pb-24 w-full">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-white font-display text-5xl md:text-7xl tracking-wider"
          >
            Solera 32
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-white/70 uppercase tracking-[0.3em] text-sm mt-6"
          >
            The First Chapter
          </motion.p>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-background">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-xl md:text-2xl font-light leading-relaxed tracking-wide text-foreground"
          >
            Defined by uncompromised attention to detail, the Solera 32 embodies an exclusivity rarely found. Each vessel is handcrafted, ensuring that the finished tender is as unique as the waters it navigates.
          </motion.p>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-display text-3xl md:text-4xl text-center mb-16"
          >
            Specification
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
            {[
              { label: "Length overall (LOA)", value: "9.6 m" },
              { label: "Beam", value: "3.0 m" },
              { label: "Draft", value: "0.59 m" },
              { label: "Fuel Capacity", value: "1100 L" },
              { label: "Fresh Water", value: "330 L" },
              { label: "Black Water", value: "285 L" },
            ].map((spec, i) => (
              <motion.div 
                key={spec.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex justify-between items-end border-b border-white/20 pb-4"
              >
                <span className="text-sm uppercase tracking-widest opacity-70">{spec.label}</span>
                <span className="font-display text-xl">{spec.value}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-32 px-6 md:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div 
                key={img.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="aspect-[3/4] overflow-hidden bg-muted cursor-pointer group relative"
                onClick={() => setSelectedImage(`${import.meta.env.BASE_URL}images/${img.src}`)}
              >
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500 z-10 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity tracking-widest uppercase text-sm">View</span>
                </div>
                <img 
                  src={`${import.meta.env.BASE_URL}images/${img.src}`} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary/95 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-8 right-8 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} strokeWidth={1} />
            </button>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage} 
              className="max-w-full max-h-full object-contain shadow-2xl"
              alt="Gallery enlarged"
              onClick={(e) => e.stopPropagation()} // prevent clicking image from closing
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
