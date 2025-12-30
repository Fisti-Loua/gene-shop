
import React, { useState, useMemo } from 'react';
import { PRODUCTS, CATEGORIES } from './constants';
import { Product, CartItem } from './types';
import { ProductCard } from './components/ProductCard';
import { CartSidebar } from './components/CartSidebar';
import { ChatAssistant } from './components/ChatAssistant';
import { SearchIcon, ShoppingCartIcon } from './components/Icons';

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Price filtering state
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');

  // Cart Logic
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Filter Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesCategory = selectedCategory === 'Tous' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const price = product.price;
      const min = minPrice === '' ? 0 : parseFloat(minPrice);
      const max = maxPrice === '' ? Infinity : parseFloat(maxPrice);
      
      const matchesPrice = price >= min && price <= max;

      return matchesCategory && matchesSearch && matchesPrice;
    });
  }, [selectedCategory, searchQuery, minPrice, maxPrice]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Tous');
    setMinPrice('');
    setMaxPrice('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo Section */}
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => {setSelectedCategory('Tous'); setSearchQuery('')}}>
              <div className="w-10 h-10 relative flex items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-blue-500 to-green-400 p-0.5">
                <div className="bg-white w-full h-full rounded-[7px] flex items-center justify-center">
                   <svg viewBox="0 0 100 100" className="w-8 h-8">
                    <path d="M30 40 C 30 20, 70 20, 70 40" fill="none" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />
                    <path d="M20 40 L80 40 L75 85 L25 85 Z" fill="#2563eb" opacity="0.1" />
                    <path d="M20 40 L80 40 L75 85 L25 85 Z" fill="none" stroke="#2563eb" strokeWidth="4" />
                    <path d="M35 55 Q 50 45, 65 55 T 65 75 Q 50 85, 35 75 T 35 55" fill="none" stroke="#22c55e" strokeWidth="6" />
                   </svg>
                </div>
              </div>
              <h1 className="text-2xl font-black tracking-tight flex">
                <span className="text-blue-600">Gene</span>
                <span className="text-green-500">Shop</span>
              </h1>
            </div>

            {/* Desktop Navigation / Search */}
            <div className="hidden md:flex flex-1 max-w-lg mx-12">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-full leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all"
                  placeholder="Rechercher sur GeneShop..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button 
                className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCartIcon className="w-7 h-7" />
                {cart.length > 0 && (
                  <span className="absolute top-1 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-green-500 rounded-full border-2 border-white">
                    {cart.reduce((a,c) => a + c.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Categories Tab */}
        <div className="bg-white border-b border-gray-200 overflow-x-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`
                    whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors
                    ${selectedCategory === category
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                  `}
                >
                  {category}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Banner */}
        {!searchQuery && selectedCategory === 'Tous' && (
          <div className="mb-12 rounded-2xl bg-white overflow-hidden shadow-sm border border-gray-100 relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 opacity-100"></div>
            <div className="relative px-8 py-16 sm:px-16 sm:py-20 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="text-center md:text-left flex-1">
                <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-100 rounded-full">
                  Bienvenue chez GeneShop Guinée
                </span>
                <h2 className="text-4xl font-black tracking-tight text-gray-900 sm:text-5xl">
                  Le meilleur du style <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-500">& de l'innovation.</span>
                </h2>
                <p className="mt-6 text-lg text-gray-600 max-w-xl leading-relaxed">
                  Audio, Mode, Perruques et Studio. Profitez des meilleurs prix en GNF avec une livraison rapide à Conakry et en province.
                </p>
                <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
                  <button 
                    onClick={() => setSelectedCategory('Micro')}
                    className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all"
                  >
                    Audio & Studio
                  </button>
                  <button 
                    onClick={() => setSelectedCategory('Vetement')}
                    className="px-6 py-3 bg-white text-gray-800 border border-gray-200 font-bold rounded-xl shadow-sm hover:bg-gray-50 hover:-translate-y-1 transition-all"
                  >
                    Mode & Style
                  </button>
                </div>
              </div>
              <div className="hidden lg:block flex-shrink-0">
                 <div className="w-64 h-64 bg-white rounded-full border-8 border-green-50 flex items-center justify-center shadow-inner relative overflow-hidden">
                    <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-blue-500 to-green-400 opacity-10 blur-2xl absolute"></div>
                    <svg viewBox="0 0 100 100" className="w-32 h-32">
                      <path d="M30 40 C 30 20, 70 20, 70 40" fill="none" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />
                      <path d="M20 40 L80 40 L75 85 L25 85 Z" fill="none" stroke="#2563eb" strokeWidth="4" />
                      <path d="M35 55 Q 50 45, 65 55 T 65 75 Q 50 85, 35 75 T 35 55" fill="none" stroke="#22c55e" strokeWidth="6" />
                    </svg>
                 </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-4">
          <div className="text-sm font-semibold text-gray-700 uppercase tracking-wider flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="2" y1="14" x2="6" y2="14"></line><line x1="10" y1="8" x2="14" y2="8"></line><line x1="18" y1="16" x2="22" y2="16"></line></svg>
            Budget (GNF)
          </div>
          
          <div className="flex flex-1 items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1">
              <input
                type="number"
                placeholder="Min"
                className="w-full pl-4 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>
            <span className="text-gray-400 font-medium">—</span>
            <div className="relative flex-1">
              <input
                type="number"
                placeholder="Max"
                className="w-full pl-4 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>

          {(minPrice !== '' || maxPrice !== '' || selectedCategory !== 'Tous' || searchQuery !== '') && (
            <button 
              onClick={resetFilters}
              className="text-sm font-medium text-red-500 hover:text-red-700 transition-colors flex items-center gap-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
              Effacer
            </button>
          )}
        </div>

        {/* Product Grid */}
        <div className="mb-8">
           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
             <h2 className="text-2xl font-bold text-gray-900">
               {searchQuery ? `Résultats pour "${searchQuery}"` : selectedCategory}
               <span className="ml-3 text-sm font-normal text-gray-500">{filteredProducts.length} articles</span>
             </h2>
           </div>
           
           {filteredProducts.length > 0 ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {filteredProducts.map(product => (
                 <ProductCard 
                   key={product.id} 
                   product={product} 
                   onAddToCart={addToCart} 
                 />
               ))}
             </div>
           ) : (
             <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
               <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun produit trouvé</h3>
               <button onClick={resetFilters} className="mt-4 text-blue-600 font-medium">Réinitialiser les filtres</button>
             </div>
           )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-12 px-4 overflow-hidden sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                 <h4 className="text-xl font-black tracking-tight flex">
                  <span className="text-blue-600">Gene</span>
                  <span className="text-green-500">Shop</span>
                </h4>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                Votre destination de confiance en Guinée pour l'audio, la mode et le studio.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 text-blue-600">Contact Guinée</h4>
              <p className="text-gray-900 font-black text-2xl tracking-tight">6272 30 228</p>
              <p className="text-gray-400 text-xs mt-2 uppercase font-semibold">Service Client Conakry</p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 text-green-600">Newsletter</h4>
              <div className="flex gap-2">
                <input type="email" placeholder="Email" className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 outline-none" />
                <button className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-green-600 transition-colors">OK</button>
              </div>
            </div>
          </div>
          <p className="mt-12 text-center text-xs text-gray-400 border-t border-gray-50 pt-8">
            &copy; 2024 GeneShop Guinée. Tous les prix sont en Franc Guinéen (GNF). Contact : 627230228.
          </p>
        </div>
      </footer>

      {/* Floating Components */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart} 
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onClearCart={clearCart}
      />
      
      <ChatAssistant />
    </div>
  );
}

export default App;
