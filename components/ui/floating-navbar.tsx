import React, { useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "../../lib/utils";
import { Shield } from "lucide-react";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    const direction = current - previous;

    // Always show at the top (less than 50px) or when scrolling up
    if (current < 50) {
      setVisible(true);
    } else {
      if (direction < 0) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    }
  });

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (href === "#") {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, vi o site da Federal Service e gostaria de solicitar um orçamento.");
    window.open(`https://wa.me/5512974025490?text=${message}`, '_blank');
  };

  return (
    <motion.div
      initial={{
        y: -100,
        opacity: 0,
      }}
      animate={{
        y: visible ? 0 : -100,
        opacity: visible ? 1 : 0,
      }}
      transition={{
        duration: 0.2,
      }}
      className={cn(
        "flex max-w-fit fixed top-6 inset-x-0 mx-auto border border-neutral-800 rounded-full bg-neutral-950/80 backdrop-blur-md shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] p-2 items-center justify-center space-x-2",
        className
      )}
    >
      {/* Logo */}
      <a 
        href="#inicio" 
        onClick={(e) => handleScroll(e, '#inicio')}
        className="flex items-center gap-2 pl-4 pr-2"
      >
         <img 
           src="https://painel.lipplead.com/wp-content/uploads/2025/11/logo_converted-8.webp" 
           alt="Federal Service" 
           className="h-6 sm:h-8 w-auto object-contain"
         />
      </a>

      {/* Divider */}
      <div className="h-4 w-px bg-neutral-700 block"></div>

      {navItems.map((navItem: any, idx: number) => (
        <a
          key={`link=${idx}`}
          href={navItem.link}
          onClick={(e) => handleScroll(e, navItem.link)}
          className={cn(
            "relative items-center flex space-x-1 text-neutral-400 hover:text-white font-medium transition-colors px-3 py-2 rounded-full hover:bg-neutral-800"
          )}
        >
          <span className="block sm:hidden">{navItem.icon}</span>
          <span className="hidden sm:block text-sm">{navItem.name}</span>
        </a>
      ))}
      <button 
        onClick={handleWhatsApp}
        className="border text-sm font-medium relative border-gold-500/50 text-gold-500 px-5 py-2 rounded-full hover:bg-gold-500 hover:text-neutral-950 transition-colors ml-2"
      >
        <span>Orçamento</span>
      </button>
    </motion.div>
  );
};