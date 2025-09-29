import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 p-6">
        <div className="container mx-auto flex justify-between items-center">
          {/* Logo */}
          <div className="text-white font-serif text-2xl font-bold tracking-tight">
            STALLUXE
          </div>
          
          {/* Navigation Menu */}
          <div className="hidden md:flex space-x-8 text-white/90 font-sans text-sm tracking-wide">
            <a href="#" className="hover:text-white transition-[var(--transition-fast)] uppercase">
              Collections
            </a>
            <a href="#" className="hover:text-white transition-[var(--transition-fast)] uppercase">
              Lookbook
            </a>
            <a href="#" className="hover:text-white transition-[var(--transition-fast)] uppercase">
              About
            </a>
            <a href="#" className="hover:text-white transition-[var(--transition-fast)] uppercase">
              Contact
            </a>
          </div>
          
          {/* Mobile Menu Button */}
          <button className="md:hidden text-white p-2">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>
    </div>
  );
};

export default Layout;