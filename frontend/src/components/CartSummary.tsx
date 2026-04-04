import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function CartSummary() {
    const navigate = useNavigate();
    const {cart} = useCart();
    const totalAmount = cart.reduce((sum, item) => sum + item.donationAmount, 0);
    return (
        <div style= {{ position: 'fixed', top: '10px', right: '10px', width: '150px', padding: '20px', backgroundColor: '#f8f9fa', border: '1px solid #ddd', borderRadius: '4px' }} onClick={() => navigate('/cart')}>   
        🛒 <strong>{totalAmount.toFixed(2)}</strong>
        </div>
    );
}

export default CartSummary;