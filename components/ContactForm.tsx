import React, { useState } from 'react';
import { Button } from './Button';
import { Phone, Mail, MapPin, Building } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    service: ''
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct the WhatsApp message
    const message = `*Nova Solicitação via Site*\n\n*Nome:* ${formData.name}\n*Empresa/Condomínio:* ${formData.company}\n*Telefone:* ${formData.phone}\n*Serviço de Interesse:* ${formData.service || 'Não informado'}`;
    
    // Encode the message
    const encodedMessage = encodeURIComponent(message);
    
    // Open WhatsApp
    window.open(`https://wa.me/5512974025490?text=${encodedMessage}`, '_blank');

    setStatus('success');
    setTimeout(() => setStatus('idle'), 3000);
    setFormData({ name: '', company: '', phone: '', service: '' });
  };

  return (
    <section id="contato" className="py-24 bg-neutral-900 scroll-mt-20 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-neutral-950 rounded-sm border border-neutral-800 overflow-hidden shadow-2xl">
          
          {/* Contact Info */}
          <div className="bg-neutral-900 p-10 flex flex-col justify-between border-r border-neutral-800 relative">
             <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-bl-full"></div>
            <div>
              <h5 className="text-gold-500 font-bold uppercase tracking-widest text-sm mb-2">Fale Conosco</h5>
              <h2 className="text-3xl font-serif font-bold mb-6 text-white">Confiante que faremos bons negócios</h2>
              <p className="text-neutral-400 mb-10">
                Solicite uma visita técnica gratuita. Vamos analisar sua estrutura e propor um projeto sob medida.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-gold-500 mt-1 mr-4" />
                  <div>
                    <h4 className="font-semibold text-white">Telefone / WhatsApp</h4>
                    <p className="text-neutral-400 hover:text-gold-500 transition-colors cursor-pointer" onClick={() => window.open('https://wa.me/5512974025490', '_blank')}>
                      (12) 97402-5490
                    </p>
                    <p className="text-neutral-500 text-sm"></p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-gold-500 mt-1 mr-4" />
                  <div>
                    <h4 className="font-semibold text-white">Email Comercial</h4>
                    <p className="text-neutral-400">contato@federalservice.com.br</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-gold-500 mt-1 mr-4" />
                  <div>
                    <h4 className="font-semibold text-white">Sede Administrativa</h4>
                    <p className="text-neutral-400">R. Jordão Monteiro Ferreira, 62<br />São José dos Campos - SP</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-10 lg:pl-12">
            <h3 className="text-xl font-bold text-white mb-6">Solicitar Orçamento via WhatsApp</h3>
            <p className="text-sm text-neutral-500 mb-6">Preencha os dados abaixo para ser redirecionado automaticamente ao nosso atendimento comercial.</p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-400 mb-1">Nome do Responsável</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all placeholder-neutral-600"
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-neutral-400 mb-1">Empresa / Condomínio</label>
                  <input
                    type="text"
                    id="company"
                    required
                    className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all placeholder-neutral-600"
                    placeholder="Nome da empresa"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-neutral-400 mb-1">Telefone</label>
                    <input
                    type="tel"
                    id="phone"
                    required
                    className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all placeholder-neutral-600"
                    placeholder="(XX) XXXXX-XXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                </div>
                <div>
                    <label htmlFor="service" className="block text-sm font-medium text-neutral-400 mb-1">Serviço de Interesse</label>
                    <select
                    id="service"
                    className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    >
                        <option value="" disabled>Selecione...</option>
                        <option value="Portaria e Controle de Acesso">Portaria e Controle de Acesso</option>
                        <option value="Limpeza e Conservação">Limpeza e Conservação</option>
                        <option value="Vigilância">Vigilância</option>
                        <option value="Manutenção Predial">Manutenção Predial</option>
                        <option value="Outros">Outros</option>
                    </select>
                </div>
              </div>

              <div className="pt-4">
                <Button type="submit" size="lg" className="w-full">
                  Enviar para WhatsApp
                </Button>
                {status === 'success' && (
                  <div className="mt-4 p-3 bg-green-900/30 border border-green-800 text-green-400 text-center text-sm rounded-sm">
                    Redirecionando para o WhatsApp...
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};