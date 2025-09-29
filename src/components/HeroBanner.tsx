import { Button } from "@/components/ui/button";
import heroFashion from "@/assets/hero-fashion.jpg";

const HeroBanner = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroFashion}
          alt="Stalluxe Premium Fashion Collection"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[var(--gradient-overlay)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Brand Name */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold tracking-tight">
            STALLUXE
          </h1>
          
          {/* Tagline */}
          <p className="text-lg md:text-xl lg:text-2xl font-sans font-light tracking-wide max-w-2xl mx-auto opacity-90">
            Redefining elegance for the modern woman
          </p>
          
          {/* Subtitle */}
          <p className="text-sm md:text-base font-sans font-normal tracking-wider uppercase opacity-80 letter-spacing-widest">
            Premium Fashion • Timeless Style • Exclusive Collections
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Button variant="hero" size="lg" className="text-base px-8 py-4 min-w-[200px]">
              Shop Collection
            </Button>
            <Button variant="outline" size="lg" className="text-base px-8 py-4 min-w-[200px] bg-white/10 text-white border-white/30 hover:bg-white hover:text-primary backdrop-blur-sm">
              Explore Lookbook
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center space-y-2 text-white/70">
          <span className="text-xs font-sans tracking-wider uppercase">Scroll</span>
          <div className="w-px h-8 bg-white/30 animate-pulse" />
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-8 z-10 hidden lg:block">
        <div className="text-white/20 font-serif text-9xl font-light transform -rotate-90 origin-center">
          2024
        </div>
      </div>
      
      <div className="absolute bottom-1/4 right-8 z-10 hidden lg:block">
        <div className="text-white/20 font-sans text-sm tracking-[0.3em] transform rotate-90 origin-center uppercase">
          Premium Collection
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;