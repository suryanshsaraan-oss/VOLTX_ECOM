import { useState, useEffect } from "react";
import "../styles/auth.css";
import "../styles/payment.css";
import { useCart } from "../context/CartContext";
import { placeOrderPromise } from "../utils/orderService";

export default function Payment({
  onNavigate,
  user,
  isOpen = true,
  onClose,
  totalAmount,
}) {
  const { cart, clearCart } = useCart();

  const [method, setMethod] = useState("credit");
  const [form, setForm] = useState({
    cardholderName: user?.fullname || "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    upiId: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (!user && onNavigate) {
      onNavigate("signup");
    }
  }, [user, onNavigate]);

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else if (onNavigate) {
      onNavigate("cart");
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg("");
    setSuccessMsg("");
    const handleEsc = (e) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen]);

  if (!user) return null;

  const subtotal = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const estimatedTax = subtotal > 0 ? 140 : 0;
  const computedTotal =
    typeof totalAmount === "number" ? totalAmount : subtotal + estimatedTax;

  const isCardMethod = method === "credit" || method === "debit";

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setErrorMsg("");
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      setErrorMsg("Your cart is empty.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    placeOrderPromise(cart)
      .then((receipt) => {
        clearCart();
        setSuccessMsg(
          `Order ${receipt.orderId} confirmed for ${user.fullname}!`
        );
      })
      .catch((err) => {
        setErrorMsg(err.message || "Payment failed. Please try again.");
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div
      className={`payment-modal-overlay ${isOpen ? "open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-payment-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="payment-modal">
        <div className="payment-header">
          <h2 id="checkout-payment-title">Checkout Payment</h2>
          <button
            type="button"
            className="close-modal-btn"
            aria-label="Close payment popup"
            onClick={handleClose}
          >
            &times;
          </button>
        </div>

        <div className="payment-summary">
          <span>Amount Payable</span>
          <span>
            Rs{" "}
            {Number(computedTotal || 0).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        <div className="payment-methods" role="tablist" aria-label="Payment method">
          <button
            type="button"
            role="tab"
            aria-selected={method === "credit"}
            className={`payment-method-card ${method === "credit" ? "active" : ""}`}
            onClick={() => {
              setMethod("credit");
              setErrorMsg("");
            }}
          >
            Credit Card
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={method === "debit"}
            className={`payment-method-card ${method === "debit" ? "active" : ""}`}
            onClick={() => {
              setMethod("debit");
              setErrorMsg("");
            }}
          >
            Debit Card
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={method === "upi"}
            className={`payment-method-card ${method === "upi" ? "active" : ""}`}
            onClick={() => {
              setMethod("upi");
              setErrorMsg("");
            }}
          >
            UPI / NetBank
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isCardMethod ? (
            <>
              <div className="form-group">
                <label htmlFor="pay-holder">Cardholder Name</label>
                <input
                  type="text"
                  id="pay-holder"
                  name="cardholderName"
                  placeholder="Name on card"
                  value={form.cardholderName}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="pay-number">Card Number</label>
                <input
                  type="text"
                  id="pay-number"
                  name="cardNumber"
                  placeholder="1234 5678 9101 1121"
                  maxLength={19}
                  value={form.cardNumber}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="pay-expiry">Expiry Date</label>
                  <input
                    type="text"
                    id="pay-expiry"
                    name="expiry"
                    placeholder="MM/YY"
                    maxLength={5}
                    value={form.expiry}
                    onChange={handleFieldChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="pay-cvv">CVV</label>
                  <input
                    type="text"
                    id="pay-cvv"
                    name="cvv"
                    placeholder="123"
                    maxLength={4}
                    value={form.cvv}
                    onChange={handleFieldChange}
                    required
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="form-group">
              <label htmlFor="pay-upi">UPI ID / VPA</label>
              <input
                type="text"
                id="pay-upi"
                name="upiId"
                placeholder="username@upi"
                value={form.upiId}
                onChange={handleFieldChange}
                required
              />
            </div>
          )}

          <button
            type="submit"
            className="pay-now-btn"
            disabled={isSubmitting || Boolean(successMsg)}
          >
            {isSubmitting ? "Processing Payment..." : "Pay & Complete Order \u2192"}
          </button>

          {errorMsg && (
            <p
              style={{
                marginTop: "12px",
                color: "var(--pink, #ff3d81)",
                fontSize: "0.9rem",
              }}
            >
              {errorMsg}
            </p>
          )}
          {successMsg && (
            <p
              style={{
                marginTop: "12px",
                color: "var(--teal, #00e5c7)",
                fontWeight: 600,
                fontSize: "0.95rem",
              }}
            >
              {successMsg}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}