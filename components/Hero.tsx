import React from 'react';
import { Button } from './Button';
import { ShieldCheck, ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, gostaria de solicitar um orçamento personalizado para minha empresa/condomínio.");
    window.open(`https://wa.me/5512974025490?text=${message}`, '_blank');
  };

  return (
    <section id="inicio" className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
          alt="Federal Service Corporate Headquarters" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/90 to-neutral-900/40"></div>
        {/* Abstract Gold Elements */}
        <div className="absolute bottom-0 right-0 w-1/3 h-full bg-gradient-to-l from-gold-500/5 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-500/30 bg-gold-500/10 backdrop-blur-sm mb-6">
              <ShieldCheck className="w-4 h-4 text-gold-500" />
              <span className="text-gold-200 text-xs font-medium tracking-wider uppercase">13 Anos de Excelência</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif text-white leading-tight mb-6">
              A Estrutura da Sua Empresa em <span className="text-gold-500">Boas Mãos</span>
            </h1>
            
            <p className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Há 13 anos cuidando de cada ambiente com excelência. Oferecemos atuação preventiva, tecnologia de ponta e redução comprovada de custos operacionais.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" onClick={handleWhatsApp}>
                Solicitar Orçamento
              </Button>
              <Button variant="outline" size="lg" onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}>
                Nossos Serviços
              </Button>
            </div>
            
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 border-t border-neutral-800 pt-8">
              <div>
                <span className="block text-3xl font-serif font-bold text-white">500+</span>
                <span className="text-xs text-neutral-400 uppercase tracking-widest">Colaboradores</span>
              </div>
              <div className="w-px h-10 bg-neutral-800"></div>
              <div>
                <span className="block text-3xl font-serif font-bold text-white">24/7</span>
                <span className="text-xs text-neutral-400 uppercase tracking-widest">Monitoramento</span>
              </div>
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            {/* Decorative geometrical shape */}
            <div className="absolute -inset-4 border border-gold-500/20 rounded-sm z-0"></div>
            <div className="relative z-10 aspect-[4/5] rounded-sm overflow-hidden shadow-2xl bg-neutral-900 border border-neutral-800">
               <img 
                 src="https://painel.lipplead.com/wp-content/uploads/2025/11/imagem201_converted-1.webp" 
                 alt="Gestão Corporativa Federal Service" 
                 className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>
               
               <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-white font-serif italic text-xl">"Segurança é a base para o crescimento sustentável."</p>
                  <div className="h-1 w-12 bg-gold-500 mt-4"></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};