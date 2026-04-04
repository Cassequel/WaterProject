import WelcomeBand from "../components/WelcomeBand";
import { useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import type { CartItem } from "../types/cartItem";

function DonatePage() {
    const navigate = useNavigate();
    const { projectName, projectID } = useParams();
    const {addToCart} = useCart();
    const [donationAmount, setDonationAmount] = useState<number>(0);
    
    
    const handleAddToCart = () => {
        const newItem: CartItem = {
            projectID: Number(projectID),
            projectName: String(projectName),
            donationAmount: donationAmount
        };
        addToCart(newItem);
        navigate('/cart');
    };

    return (
        <>
        <WelcomeBand />
        <h2 className="mt-4">Donate to {projectName}</h2>
        <div>
            <input type="number" placeholder="Enter Amount" value={donationAmount} onChange={(x) => setDonationAmount(Number(x.target.value))} />
            <button className="btn-primary" onClick={handleAddToCart}>
                Add to cart
            </button>
        </div>
        <button className="btn btn-success" style={{ width: '100px', marginRight: 'auto', marginLeft: 'auto'}} onClick={() => navigate(-1)}>
            Go Back
        </button>
        </>
    )
}

export default DonatePage