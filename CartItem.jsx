import React from 'react';
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';
import Button from './Button';

const CartItem = ({ item, onUpdateQty }) => {
  return (
    <div className="flex items-center bg-white rounded-lg shadow p-4 mb-4">
      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
      
      <div className="flex-1 ml-4">
        <h3 className="font-semibold text-gray-800">{item.name}</h3>
        <p className="text-blue-600 font-bold">${item.price}</p>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button 
          variant="secondary" 
          onClick={() => onUpdateQty(item.id, item.qty - 1)}
          className="px-2 py-1"
        >
          <FiMinus />
        </Button>
        
        <span className="w-8 text-center font-semibold">{item.qty}</span>
        
        <Button 
          variant="secondary" 
          onClick={() => onUpdateQty(item.id, item.qty + 1)}
          className="px-2 py-1"
        >
          <FiPlus />
        </Button>
        
        <Button 
          variant="danger" 
          onClick={() => onUpdateQty(item.id, 0)}
          className="px-2 py-1 ml-2"
        >
          <FiTrash2 />
        </Button>
      </div>
    </div>
  );
};

export default CartItem;