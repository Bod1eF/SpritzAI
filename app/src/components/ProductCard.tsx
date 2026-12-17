import React from 'react';
import styles from '../css/ProductCard.module.css';
import type { ProductCardProps } from '../types';

// One fragrance in the side-by-side results. `children` renders below the details.
const ProductCard = ({ title, variant, image, name, category, description, price, children }: ProductCardProps) => (
  <div className={`${styles.card} ${styles[variant]}`}>
    <h3 className={styles.title}>{title}</h3>
    <img src={image} alt={image} className={styles.image} />
    <p><strong>Name:</strong> {name}</p>
    <p><strong>Category:</strong> {category}</p>
    <p><strong>Description:</strong> {description}</p>
    <p><strong>Price:</strong> ${price}</p>
    {children}
  </div>
);

export default ProductCard;
