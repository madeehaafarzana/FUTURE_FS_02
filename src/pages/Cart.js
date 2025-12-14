import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalPrice
  } = useContext(CartContext);

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map(item => (
            <div
                key={item.id}
                className="row align-items-center border p-3 mb-2 text-center text-md-start"
            >
                {/* Product name */}
                <div className="col-12 col-md-3 fw-bold">
                {item.name}
                </div>

                {/* Quantity controls */}
                <div className="col-12 col-md-3 my-2">
                <button
                    className="btn btn-secondary btn-sm me-2"
                    onClick={() => decreaseQty(item.id)}
                >
                    -
                </button>

                {item.qty}

                <button
                    className="btn btn-secondary btn-sm ms-2"
                    onClick={() => increaseQty(item.id)}
                >
                    +
                </button>
                </div>

                {/* Price */}
                <div className="col-12 col-md-3">
                ₹{item.price * item.qty}
                </div>

                {/* Remove button */}
                <div className="col-12 col-md-3 mt-2 mt-md-0">
                <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeFromCart(item.id)}
                >
                    Remove
                </button>
                </div>
            </div>
        ))}


          <h4 className="mt-3">Total: ₹{totalPrice}</h4>

          <a href="/checkout" className="btn btn-success mt-3">
            Proceed to Checkout
          </a>
        </>
      )}
    </div>
  );
};

export default Cart;
