import React from 'react';

// One fragrance in the side-by-side results. `children` renders below the details.
const ProductCard = ({ title, background, image, name, category, description, price, children }) => (
  <div style={{ ...styles.card, background }}>
    <h3 style={styles.title}>{title}</h3>
    <img src={image} alt={image} style={styles.image} />
    <p><strong>Name:</strong> {name}</p>
    <p><strong>Category:</strong> {category}</p>
    <p><strong>Description:</strong> {description}</p>
    <p><strong>Price:</strong> ${price}</p>
    {children}
  </div>
);

const styles = {
  card: {
    borderRadius: '20px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    padding: '20px',
    flex: '1 1 400px',
    maxWidth: '450px',
  },
  title: {
    fontFamily: 'Playfair',
    fontSize: '22px',
    color: '#333',
  },
  image: {
    width: '100%',
    borderRadius: '12px',
    marginTop: '10px',
    marginBottom: '15px',
  },
};

export default ProductCard;
