
import React, { useState } from 'react';
import { CartItem } from '../types';
import { XIcon, TrashIcon, SparklesIcon } from './Icons';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onClearCart: () => void;
}

type ContactMethod = 'phone' | 'email';

export const CartSidebar: React.FC<CartSidebarProps> = ({ 
  isOpen, 
  onClose, 
  cart, 
  onRemoveItem,
  onUpdateQuantity,
  onClearCart
}) => {
  const [isCheckout, setIsCheckout] = useState(false);
  const [orderStatus, setOrderStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [contactMethod, setContactMethod] = useState<ContactMethod>('phone');
  const [customer, setCustomer] = useState({ name: '', contact: '', address: '' });

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const formattedTotal = total.toLocaleString('fr-FR');

  const generateOrderSummary = () => {
    const itemsList = cart.map(item => `- ${item.name} (x${item.quantity}): ${(item.price * item.quantity).toLocaleString('fr-FR')} GNF`).join('\n');
    return `Bonjour GeneShop,\n\nNouvelle commande de ${customer.name}\n\nArticles:\n${itemsList}\n\nTotal: ${formattedTotal} GNF\nAdresse: ${customer.address}\nContact: ${customer.contact}`;
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.name || !customer.contact || !customer.address) return;

    setOrderStatus('loading');
    const summary = generateOrderSummary();
    const ownerPhone = "627230228";
    const ownerEmail = "fassoucelestinloua@gmail.com";

    setTimeout(() => {
      if (contactMethod === 'phone') {
        // Déclenche l'ouverture de l'application SMS avec le texte pré-rempli
        window.location.href = `sms:+224${ownerPhone}?body=${encodeURIComponent(summary)}`;
      } else {
        // Déclenche l'ouverture de l'application Mail
        const subject = encodeURIComponent(`Commande GeneShop - ${customer.name}`);
        window.location.href = `mailto:${ownerEmail}?subject=${subject}&body=${encodeURIComponent(summary)}`;
      }
      
      setOrderStatus('success');
      onClearCart();
    }, 1000);
  };

  const closeAndReset = () => {
    onClose();
    setTimeout(() => {
      setIsCheckout(false);
      setOrderStatus('idle');
      setCustomer({ name: '', contact: '', address: '' });
    }, 300);
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={closeAndReset}
      />
      
      {/* Sidebar Panel */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
            <div>
              <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
                {orderStatus === 'success' ? 'Presque fini !' : isCheckout ? 'Finaliser la commande' : 'Votre Panier'}
                {!isCheckout && cart.length > 0 && <span className="text-sm font-medium text-gray-400">({cart.length})</span>}
              </h2>
            </div>
            <button onClick={closeAndReset} className="text-gray-400 hover:text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
              <XIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
            {orderStatus === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-fadeIn">
                <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Prêt !</h3>
                <p className="text-gray-600 mb-8 max-w-xs mx-auto">
                  Votre application de messagerie s'est ouverte. Cliquez simplement sur <b>"Envoyer"</b> pour nous transmettre votre commande.
                </p>
                <button 
                  onClick={closeAndReset}
                  className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"
                >
                  Retour à la boutique
                </button>
              </div>
            ) : isCheckout ? (
              <div className="animate-fadeIn">
                <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                  {/* Contact Method Selector */}
                  <div className="bg-gray-50 p-1 rounded-xl flex">
                    <button 
                      type="button"
                      onClick={() => setContactMethod('phone')}
                      className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${contactMethod === 'phone' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}
                    >
                      Commander par SMS
                    </button>
                    <button 
                      type="button"
                      onClick={() => setContactMethod('email')}
                      className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${contactMethod === 'email' ? 'bg-white text-green-600 shadow-sm' : 'text-gray-500'}`}
                    >
                      Commander par Email
                    </button>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Votre Nom Complet</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="Ex: Amadou Diallo"
                      value={customer.name}
                      onChange={(e) => setCustomer({...customer, name: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {contactMethod === 'phone' ? 'Votre Numéro de Téléphone' : 'Votre Adresse Email'}
                    </label>
                    <input 
                      required
                      type={contactMethod === 'phone' ? 'tel' : 'email'} 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder={contactMethod === 'phone' ? 'Ex: 622 00 00 00' : 'Ex: client@mail.com'}
                      value={customer.contact}
                      onChange={(e) => setCustomer({...customer, contact: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Adresse de livraison</label>
                    <textarea 
                      required
                      rows={2}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                      placeholder="Quartier, Ville, Points de repère..."
                      value={customer.address}
                      onChange={(e) => setCustomer({...customer, address: e.target.value})}
                    />
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-gray-500 font-medium">Total Commande</span>
                      <span className="text-2xl font-black text-gray-900">{formattedTotal} GNF</span>
                    </div>
                    
                    <div className="flex gap-4">
                       <button 
                        type="button"
                        onClick={() => setIsCheckout(false)}
                        className="flex-1 py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-all"
                      >
                        Retour
                      </button>
                      <button 
                        type="submit"
                        disabled={orderStatus === 'loading'}
                        className={`flex-[2] py-4 ${contactMethod === 'phone' ? 'bg-blue-600' : 'bg-green-600'} text-white font-bold rounded-xl shadow-xl hover:opacity-90 transition-all flex items-center justify-center gap-2`}
                      >
                        {orderStatus === 'loading' ? (
                           <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <>
                            <SparklesIcon className="w-5 h-5" />
                            {contactMethod === 'phone' ? 'Envoyer par SMS' : 'Envoyer par Email'}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            ) : cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 text-center px-4">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                   <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                </div>
                <p className="text-lg font-bold text-gray-900 mb-2">Votre panier est vide</p>
                <button 
                  onClick={closeAndReset}
                  className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all"
                >
                  Découvrir les produits
                </button>
              </div>
            ) : (
              <div className="space-y-6 animate-fadeIn">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-2xl overflow-hidden border border-gray-100 group-hover:border-blue-200 transition-colors">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h4 className="font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                        <p className="text-blue-500 text-xs font-bold uppercase tracking-wider mt-0.5">{item.category}</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center bg-gray-50 rounded-lg p-1">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-blue-600 transition-colors"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-blue-600 transition-colors"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-black text-gray-900">{(item.price * item.quantity).toLocaleString('fr-FR')} GNF</span>
                          <button 
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1.5 text-red-300 hover:text-red-500 transition-colors"
                          >
                            <TrashIcon className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="border-t border-gray-100 pt-6 mt-6">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-gray-500 font-bold uppercase text-xs tracking-widest">Sous-total</span>
                    <span className="text-2xl font-black text-gray-900">{formattedTotal} GNF</span>
                  </div>
                  <button 
                    onClick={() => setIsCheckout(true)}
                    className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 hover:-translate-y-0.5 transition-all active:scale-95 flex items-center justify-center gap-3"
                  >
                    Passer la commande
                  </button>
                  <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-tighter">
                    Service direct : 627 23 02 28
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
