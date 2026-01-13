import React from 'react'
import '../style/ProductCard.css'
import { useDispatch, useSelector } from 'react-redux';
import { buyProduct, sellProduct} from '../redux/shopSlice'

function ProductCard({ product }) {
    const dispatch = useDispatch();

    const balance = useSelector((state) => state.shop.balance);

    const quantity= useSelector (
        (state) => state.shop.cart[product.id] || 0
    );

  return (
    <div className='product-card'>
        <img
            className='product-card-image'
            src={product.image}
            alt={product.name}
        />

        <h3 className='product-card-name'>{product.name}</h3>

        <p className='product-card-price'>
            ${product.price.toLocaleString()}
        </p>

        <div className='product-card-controls'>
            <button 
                className = 'product-card-button'
                onClick = {() => 
                    dispatch(
                        sellProduct({id: product.id, price: product.price})
                    )
                }
                disabled={quantity === 0} // satacak ürün yoksa
            >
                Sell
            </button>

            <input
                className='product-card-quantity'
                value={quantity} // reduxdan geliyor
                readOnly
            />

            <button 
                className = 'product-card-button'
                onClick={ () => 
                    dispatch(
                        buyProduct({ id: product.id, price: product.price})
                    )
                }
                    disabled = { balance < product.price}
                >
                Buy
            </button>
        </div>
    </div>
  );
}

export default ProductCard
