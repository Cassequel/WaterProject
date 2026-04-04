import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const navigate = useNavigate();
  const {cart, removeFromCart   } = useCart();

  return (
    <div>
        <div>
            <h2>Your Cart</h2>
            <div>{cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <ul>
                    {cart.map((item) => (
                        <li key={item.projectID}>
                            <strong>{item.projectName}</strong> - ${item.donationAmount.toFixed(2)}
                            <button onClick={() => removeFromCart(item.projectID)}>Remove</button>
                        </li>
                    ))}
                </ul>
            )}
            </div>
            <h3>Total: ${cart.reduce((sum, item) => sum + item.donationAmount, 0).toFixed(2)}</h3>
            <button>Checkout</button>
            <button onClick={() => navigate('/')}>Continue Browsing</button>
        </div>
        <button className="btn btn-success" style={{ width: '100px', marginRight: 'auto', marginLeft: 'auto'}} onClick={() => navigate(-1)}>Go Back</button>

    </div>
  );
}

export default CartPage;