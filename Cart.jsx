import React from 'react';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import Button from '../components/Button';
import { FiShoppingBag } from 'react-icons/fi';

const Cart = ({ cart, updateQty }) => {
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <FiShoppingBag className="text-6xl text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-600 mb-6">Add some products to get started</p>
        <Link to="/products">
          <Button variant="primary">Browse Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {cart.map(item => (
            <CartItem 
              key={item.id} 
              item={item} 
              onUpdateQty={updateQty}
            />
          ))}
        </div>
        
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-semibold">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping:</span>
                <span className="font-semibold">$5.00</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="text-lg font-bold">Total:</span>
                  <span className="text-lg font-bold text-blue-600">
                    ${(total + 5).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
            
            <Button variant="primary" className="w-full">
              Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;