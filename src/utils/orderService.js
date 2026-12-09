export function placeOrderPromise(cartItems) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!cartItems || cartItems.length === 0) {
        reject(new Error("Your cart is empty."));
        return;
      }

      const total = cartItems.reduce((sum, item) => sum + item.price, 0);
      resolve({
        orderId: "VOLTX-" + Math.floor(100000 + Math.random() * 900000),
        itemCount: cartItems.length,
        total,
      });
    }, 1200);
  });
}