import React, { useState } from 'react';
import { Instagram, Facebook, MapPin, Mail, Phone, X } from 'lucide-react';

export const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  const closeModal = () => setActiveModal(null);

  const whatsappNumber = "551235000340";
  const message = encodeURIComponent("Olá, tudo bom? Estava no site do Federal Service e tenho uma dúvida");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <>
      <footer className="bg-neutral-950 text-neutral-400 py-16 border-t border-neutral-900 relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            
            <div className="md:col-span-1">
              <div className="mb-6">
                  <a 
                    href={whatsappLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-block hover:opacity-80 transition-opacity cursor-pointer"
                    title="Falar no WhatsApp"
                  >
                    <img 
                       src="https://painel.lipplead.com/wp-content/uploads/2025/11/PulseFlix-1.png" 
                       alt="PulseFlix Marketing" 
                       className="h-12 w-auto object-contain"
                     />
                  </a>
              </div>
              <p className="text-sm leading-relaxed mb-6 text-neutral-500">
                Soluções integradas em terceirização e segurança patrimonial.
                Compromisso com a eficiência, ética e a proteção do seu negócio.
              </p>
              <div className="flex space-x-4 mb-6">
                <a 
                  href="https://www.instagram.com/federalservice7" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-gold-500 transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a 
                  href="https://www.facebook.com/federalservice7" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-gold-500 transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
              <p className="text-xs text-neutral-600 font-medium">
                ©️2025 PulseFlix Marketing
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6 font-serif">Políticas</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <button onClick={() => setActiveModal('privacy')} className="hover:text-gold-500 transition-colors text-left focus:outline-none">
                    Políticas de Privacidade
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveModal('terms')} className="hover:text-gold-500 transition-colors text-left focus:outline-none">
                    Termos de Uso
                  </button>
                </li>
              </ul>
            </div>

            <div>
               <h4 className="text-white font-semibold mb-6 font-serif">Contato Direto</h4>
               <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-gold-500" />
                      <span>(12) 97402-5490</span>
                  </div>
                  <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-gold-500" />
                      <span>contato@federalservice.com.br</span>
                  </div>
                  <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-gold-500 mt-1" />
                      <span>R. Jordão Monteiro Ferreira, 62<br/>São José dos Campos - SP</span>
                  </div>
               </div>
            </div>
          </div>
          
          <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-600">
            <p>&copy; {new Date().getFullYear()} Federal Service. Todos os direitos reservados.</p>
            <p>Desenvolvido com excelência.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={closeModal}>
          <div 
            className="bg-neutral-900 border border-neutral-800 rounded-lg w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh]" 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-neutral-800 flex justify-between items-center bg-neutral-950 rounded-t-lg">
              <h3 className="text-lg font-serif font-bold text-white">
                {activeModal === 'privacy' ? 'Política de Privacidade' : 'Termos de Uso'}
              </h3>
              <button onClick={closeModal} className="text-neutral-400 hover:text-white transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto text-sm text-neutral-300 leading-relaxed space-y-4 custom-scrollbar">
              {activeModal === 'privacy' ? (
                <>
                  <p className="font-semibold text-white">Este site prima pelo compromisso com a segurança e privacidade de seus usuários e visitantes. Vale ressaltar que esta política pode ser alterada a qualquer tempo, razão pela qual recomendamos sua verificação periódica.</p>
                  
                  <p><strong>Última Atualização: 23/10/2025.</strong></p>
                  
                  <p>A presente Política de Privacidade se aplica a todas as mídias controladas pela Agência PulseFlix Marketing, incluindo o website www.pelapele.com.br e a todos os websites e aplicativos onde esta Política estiver publicada (“mídias digitais”).</p>
                  
                  <p>Ao utilizar mídias controladas pela Agência PulseFlix Marketing, você concorda com os termos e condições desta Política de Privacidade e com o tratamento de Dados Pessoais conforme abaixo especificado. Se você não concordar com os termos e condições desta Política de Privacidade, por favor, não use as mídias controladas.</p>
                  
                  <p>Nossas mídias podem conter links para websites ou mídias de terceiros, aos quais não se aplica a presente Política de Privacidade e pelos quais não nos responsabilizamos.</p>

                  <h4 className="text-gold-500 font-bold mt-4">1. Encarregado de Dados</h4>
                  <p>Nosso(a) Encarregado(a) de Dados pode ser contatado(a) por meio do endereço de e-mail suporte@pulsex.net.br.</p>

                  <h4 className="text-gold-500 font-bold mt-4">2. Quais informações coletamos e de que forma?</h4>
                  <p>Ao interagir com as mídias controladas, você nos fornece Dados Pessoais que possibilitam a realização de nossas atividades. A recusa em fornecer seus Dados Pessoais pode impactar a sua experiência em nossas mídias e inviabilizar o processamento de pedidos.</p>
                  <p>Aqui estão alguns exemplos de situações em que podemos coletar seus Dados Pessoais nas mídias controladas:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Ao se cadastrar para acessar uma mídia controlada, você fornece dados de identificação e contato, como nome e e-mail.</li>
                    <li>Ao solicitar um orçamento ou fazer um pedido de produto ou serviço prestado, você fornece dados de identificação, contato e pagamento, como nome, e-mail, telefone e número de cartão de crédito.</li>
                    <li>Ao interagir com nossas mídias digitais, você fornece informações técnicas, como número do IP de acesso, sistema operacional, data e horário do acesso, navegador utilizado e páginas visualizadas.</li>
                  </ul>
                  <p>Além disso, nossas mídias digitais podem utilizar arquivos de texto conhecido como “cookies”, que armazenam informações em seu navegador com o intuito de fornecer uma experiência personalizada em nossas mídias digitais. Os “cookies” que utilizamos armazena Dados Pessoais como e-mail e senha para facilitar seu acesso a mídias digitais em que você já esteja cadastrado. Caso não concorde com o uso de “cookies”, você pode gerenciar suas preferências nas configurações do seu navegador.</p>

                  <h4 className="text-gold-500 font-bold mt-4">3. Como nós usamos seus Dados Pessoais?</h4>
                  <p>A PulseFlix agência de Marketing poderá utilizar seus Dados Pessoais para as seguintes finalidades:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Processar pedidos de produtos ou serviços;</li>
                    <li>Responder a dúvidas e solicitações de consumidores;</li>
                    <li>Prestar atendimento ao consumidor;</li>
                    <li>Manter seus dados cadastrais atualizados;</li>
                    <li>Otimizar o uso e a experiência do usuário em nossas mídias;</li>
                    <li>Proteção ao crédito;</li>
                    <li>Segurança física ou segurança da informação;</li>
                    <li>Cumprir obrigações legais ou regulatórias;</li>
                    <li>Pesquisa de mercado e inteligência de mercado;</li>
                    <li>Prevenção e investigação de atos criminosos;</li>
                    <li>Pesquisa e desenvolvimento de produtos e serviços.</li>
                  </ul>
                  <p>A Agência PulseFlix Marketing adota todas as medidas técnicas e administrativas necessárias para garantir que seus Dados Pessoais somente serão acessados por pessoas autorizadas, cujas atividades são relacionadas à finalidade da coleta dos Dados Pessoais.</p>

                  <h4 className="text-gold-500 font-bold mt-4">4. Com quem meus Dados Pessoais são compartilhados?</h4>
                  <p>A Agência PulseFlix Marketing não comercializa Dados Pessoais sob seu controle em nenhuma hipótese. Os Dados Pessoais somente serão compartilhados com empresas coligadas ou com terceiros se houver base legal para o compartilhamento e, em qualquer hipótese, para as finalidades previstas na presente Política de Privacidade.</p>

                  <h4 className="text-gold-500 font-bold mt-4">5. Por quanto tempo meus Dados Pessoais serão armazenados?</h4>
                  <p>Adotamos medidas técnicas e administrativas razoáveis para garantir que seus Dados Pessoais não sejam armazenados por mais tempo que o necessário para atingir as finalidades descritas nesta Política de Privacidade ou por mais tempo que o permitido legalmente.</p>
                  <p>Os Dados Pessoais fornecidos por clientes ou potenciais clientes para cadastro em mídias digitais controladas serão armazenados enquanto seu cadastro permanecer ativo.</p>

                  <h4 className="text-gold-500 font-bold mt-4">6. Quais direitos eu possuo com relação aos meus Dados Pessoais?</h4>
                  <p>Como titular de dados, você possui o direito de requerer a qualquer momento (i) a confirmação da existência de tratamento; (ii) o acesso aos dados; (iii) a correção ou atualização de dados; (iv) eliminação de dados após atingida a finalidade da coleta; (v) a portabilidade de dados a outro fornecedor de serviço ou produto; (vi) a eliminação de dados tratados com base em seu consentimento; (vii) informação acerca do compartilhamento de seus dados com terceiros; (viii) informação sobre a possibilidade de não fornecer consentimento e sobre as consequências da negativa; (ix) a revogação do consentimento; (x) revisão de decisões automatizadas que afetem seus interesses.</p>
                  <p>Além disso, você possui o direito de se opor ao tratamento de seus dados pessoais caso entenda que este tratamento seja feito de forma irregular.</p>
                  <p>Você pode exercer seus direitos por meio do endereço de e-mail suporte@pulsex.net.br, Você possui, ainda, o direito de apresentar uma reclamação perante a Autoridade Nacional de Proteção de Dados (ANPD).</p>

                  <h4 className="text-gold-500 font-bold mt-4">7. Alterações nesta Política de Privacidade</h4>
                  <p>A Agência PulseFlix Marketing se reserva o direito de alterar esta Política de Privacidade de tempos em tempos, a seu exclusivo critério. Quando isso ocorrer, a data da última atualização na parte superior desta Política de Privacidade também será revista.</p>

                  <h4 className="text-gold-500 font-bold mt-4">8. Informações adicionais</h4>
                  <p>Se você tiver qualquer dúvida sobre esta Política de Privacidade ou sobre a forma como seus Dados Pessoais são utilizados, entre em contato conosco por meio do endereço de e-mail suporte@pulsex.net.br</p>
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm uppercase tracking-widest text-gold-500 mb-2">Desenvolvido by</p>
                  <p className="text-xl font-bold text-white mb-2">Agência PulseFlix Marketing</p>
                  <p className="text-neutral-400 mb-1">www.PulseX.net.br</p>
                  <p className="text-neutral-400">12 99228-0007 / 3500-0340</p>
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-neutral-800 bg-neutral-950 rounded-b-lg flex justify-end">
              <button 
                onClick={closeModal}
                className="px-4 py-2 bg-neutral-800 text-white text-xs uppercase tracking-wide rounded-sm hover:bg-neutral-700 transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};