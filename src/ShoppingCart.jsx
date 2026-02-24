import { useState } from 'react';
import './ShoppingCart.css';

const products = [
  { id: 1, name: 'Laptop', price: 1000 },
  { id: 2, name: 'Mouse', price: 50 },
  { id: 3, name: 'Keyboard', price: 80 },
];

function ShoppingCart() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeProduct = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="shopping-container">
      <h1>Shopping Cart</h1>

      <h2>Products</h2>
      {products.map((product) => (
        <div key={product.id} className="product">
          <p>
            {product.name} - ${product.price}
          </p>
          <button onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      ))}

      <h2>Cart</h2>

      {cart.length === 0 && <p className="empty">Cart is empty</p>}

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <p>
            {item.name} - ${item.price} x {item.quantity}
          </p>
          <div className="buttons">
            <button onClick={() => increaseQuantity(item.id)}>+</button>
            <button onClick={() => decreaseQuantity(item.id)}>-</button>
            <button onClick={() => removeProduct(item.id)}>Remove</button>
          </div>
        </div>
      ))}
      <div className="total-sections">
        <h3>Total Items: {totalItems}</h3>
        <h3>Total Price: ${totalPrice}</h3>
      </div>
    </div>
  );
}

export default ShoppingCart;
