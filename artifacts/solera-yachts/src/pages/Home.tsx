import { motion } from "framer-motion";

export default function Home() {
  const heroImage = `${import.meta.env.BASE_URL}images/home-hero.png`;

  return (
    <div className="w-full flex flex-col min-h-screen bg-background">
      
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-primary">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
        <div className="absolute inset-0 z-1 bg-navy-gradient" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="text-white font-display text-4xl md:text-6xl lg:text-7xl leading-tight text-balance"
          >
            Crafted by the Sun,<br />
            <span className="italic">Inspired by the Sea</span>
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-16 w-px h-24 bg-white/30"
          />
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-32 md:py-48 px-6 md:px-12 bg-background text-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-12"
          >
            The Vision
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display text-2xl md:text-4xl lg:text-5xl leading-relaxed text-balance"
          >
            We merge timeless design with meticulous craftsmanship, creating exclusive vessels shaped by human touch and a passion for the open water.
          </motion.p>
        </div>
      </section>

      {/* Emotional Section */}
      <section className="py-32 md:py-40 px-6 md:px-12 bg-secondary text-foreground">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="text-lg md:text-xl font-light tracking-wide leading-loose text-balance">
              To own a Solera is not merely to acquire a product. It is to inherit a carefully curated object of exclusivity. Every curve, every material is deliberately chosen to elevate your existence on the sea into an art form.
            </p>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
