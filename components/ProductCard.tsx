
import React from 'react';
import { Product } from '../types';
import { ShoppingCartIcon, StarIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const formattedPrice = product.price.toLocaleString('fr-FR');

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
      <div className="relative h-64 overflow-hidden bg-gray-100 group">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 transition-all duration-300"></div>
        <button 
          onClick={() => onAddToCart(product)}
          className="absolute bottom-4 right-4 bg-white text-blue-600 p-3 rounded-full shadow-lg transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-blue-600 hover:text-white"
          aria-label="Ajouter au panier"
        >
          <ShoppingCartIcon className="w-5 h-5" />
        </button>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <p className="text-xs font-semibold text-blue-500 uppercase tracking-wide">{product.category}</p>
          <div className="flex items-center text-yellow-400">
            <StarIcon className="w-3 h-3" fill />
            <span className="text-xs text-gray-500 ml-1 font-medium">{product.rating}</span>
          </div>
        </div>
        
        <h3 className="font-bold text-lg text-gray-800 mb-1 leading-tight">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <span className="text-xl font-bold text-gray-900">{formattedPrice} GNF</span>
          <button 
            onClick={() => onAddToCart(product)}
            className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
          >
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
};
