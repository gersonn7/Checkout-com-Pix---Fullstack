import { useState } from "react";
import { useCart } from "./context/CartContext";

import Header from "./components/Header";
import Products from "./pages/ProductsPage";
import Cart from "./components/Cart";
import Banner from "./components/Banner";
import Footer from "./components/Footer";

import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

function App() {
  const [category, setCategory] = useState("all");
  const [cartOpen, setCartOpen] = useState(false);
  const [add, setAdd] = useState(false);

  const {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeProduct
  } = useCart();

  const showAlert = () => setAdd(true);

  const handleAddToCart = (product) => {
    addToCart(product);
    showAlert();
  };

  return (
    <>
      <Header
        setCategory={setCategory}
        cart={cart}
        setCartOpen={setCartOpen}
      />

      <Banner />

      <Products
        Category={category}
        addToCart={handleAddToCart}
      />

      <Cart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        removeProduct={removeProduct}
      />

      <Snackbar
        open={add}
        autoHideDuration={3000}
        onClose={() => setAdd(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="success" variant="filled">
          Produto adicionado ao carrinho!
        </Alert>
      </Snackbar>

      <Footer />
    </>
  );
}

export default App;