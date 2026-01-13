import React from 'react'
import ProductCard from './ProductCard'
import '../style/ProductList.css'
import { products } from '../data/Products';


function ProductList() {
  return (
        <section className='product-list'>
            {products.map((product) => (
                <ProductCard key={product.id} product={product}/>
            ))}
        </section>
  );
}

export default ProductList
