import React from 'react'
import '../style/Receipt.css'
import { useSelector } from 'react-redux';
import { products } from '../data/Products';

function Receipt() {
    
    const cart = useSelector((state) => state.shop.cart);

    const purchasedItems = products 
        .filter((p) => cart[p.id] > 0)
        .map((p) => ({
            id: p.id,
            name: p.name,
            price: p.price,
            quantity: cart[p.id],
            total: p.price * cart[p.id],
        }));

        const grandTotal = purchasedItems.reduce((sum, item) => sum + item.total, 0);

        if (purchasedItems.length === 0) {
            return (
                <div className='receipt'>
                    <h2>Receipt</h2>
                    <p className='receipt-empty'> No purchases yet</p>
                </div>
            );
        }

  return (
    <div className='receipt'>
        <h2>Receipt</h2>

        <div className='receipt-list'>
            {purchasedItems.map((item) => (
                <div className='receipt-row' key={item.id}>
                    <span className='receipt-name'> {item.name} </span>

                    <span className='receipt-qty'>x{item.quantity}</span>

                    <span className='receipt-total'>
                        ${item.total.toLocaleString()}
                    </span>
                </div>
            ))}
        </div>

        <div className='receipt-footer'>
            <span>Total</span>
            <span>${grandTotal.toLocaleString()}</span>
        </div>      
    </div>
  );
}

export default Receipt
