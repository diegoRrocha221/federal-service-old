import React from 'react';
import { Button } from './Button';
import { MapPin, Building } from 'lucide-react';

export const GlobalReach: React.FC = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, gostaria de agendar uma visita à sede da Federal Service para conhecer melhor a empresa.");
    window.open(`https://wa.me/5512974025490?text=${message}`, '_blank');
  };

  return (
    <section className="py-24 bg-neutral-950 relative overflow-hidden border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full border border-gold-500/20 bg-gold-500/10 text-gold-500 text-sm font-medium mb-6">
            <MapPin className="h-4 w-4" />
            <span>Localização Estratégica</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-6">
            Presença sólida onde <br/>
            <span className="text-gold-500">você precisa</span>
          </h2>
          <p className="text-lg text-neutral-400 leading-relaxed">
             Atendemos condomínios residenciais, centros logísticos e complexos empresariais em pontos estratégicos, garantindo supervisão ágil e suporte operacional imediato.
          </p>
        </div>

        {/* Map Visualization - Google Maps Embed */}
        <div className="mb-12 border border-neutral-800 rounded-lg overflow-hidden bg-neutral-900 h-[450px] relative shadow-2xl">
          <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            scrolling="no" 
            marginHeight={0} 
            marginWidth={0} 
            title="Mapa Federal Service"
            src="https://maps.google.com/maps?q=R.%20Jord%C3%A3o%20Monteiro%20Ferreira%2C%2062%20S%C3%A3o%20Jos%C3%A9%20dos%20Campos%20-%20SP&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full grayscale-[0.8] invert-[0.9] contrast-[0.9] hover:grayscale-0 hover:invert-0 hover:contrast-100 transition-all duration-500"
            style={{ border: 0 }}
            allowFullScreen
          ></iframe>
          
          {/* Overlay gradient for better integration */}
          <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-neutral-800 rounded-lg"></div>
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
           <div className="inline-block p-1 rounded-sm bg-neutral-900 border border-neutral-800 shadow-sm">
             <div className="flex flex-col sm:flex-row items-center gap-6 px-8 py-6">
                <div className="text-left">
                  <h4 className="font-bold text-white text-lg">Venha tomar um café conosco</h4>
                  <p className="text-neutral-500 text-sm">Agende uma visita à nossa sede administrativa.</p>
                </div>
                <Button onClick={handleWhatsApp}>
                  <Building className="mr-2 h-4 w-4" />
                  Agendar Visita
                </Button>
             </div>
           </div>
        </div>

      </div>
    </section>
  );
};