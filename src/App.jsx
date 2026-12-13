import { useEffect, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import Cart from "./components/Cart";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProductDetails from "./components/ProductDetails";
import ScrollToTop from "./components/ScrollToTop";
import { products } from "./data/products";
import About from "./pages/About";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import Returns from "./pages/Returns";
import Shipping from "./pages/Shipping";
import Shop from "./pages/Shop";
import Terms from "./pages/Terms";

// Product Details route
function ProductDetailsPage({ cartItems, setCartItems }) {
  const { productId } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return <Navigate to="/" replace />;
  }

  return (
    <ProductDetails
      product={product}
      onClose={() => navigate("/")}
      cartItems={cartItems}
      setCartItems={setCartItems}
    />
  );
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("shoppaz-cart");
      const parsedCart = savedCart ? JSON.parse(savedCart) : [];

      const validCart = parsedCart.filter((item) => {
        return (
          item &&
          typeof item.id === "number" &&
          typeof item.name === "string" &&
          typeof item.price === "number" &&
          Number.isFinite(item.price) &&
          item.price >= 0 &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0
        );
      });

      return Array.isArray(parsedCart) ? validCart : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCartVisible, setIsCartVisible] = useState(false);
  const [cartMessage, setCartMessage] = useState("");
  const [setSelectedProduct] = useState(null);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isCheckoutOpen = location.pathname === "/checkout";

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("shoppaz-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Close cart after its animation finishes
  useEffect(() => {
    if (isCartOpen) return;

    const timer = setTimeout(() => {
      setIsCartVisible(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [isCartOpen]);

  function removeFromCart(id) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== id),
    );

    setCartMessage("");
  }

  function updateQuantity(id, newQuantity) {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }

    const latestProduct = products.find((product) => product.id === id);

    if (!latestProduct || latestProduct.stock <= 0) {
      setCartMessage(
        "Sorry, this product is currently out of stock. Please remove it from your cart.",
      );
      return;
    }

    const safeQuantity = Math.min(newQuantity, latestProduct.stock);

    setCartMessage("");

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id
          ? {
              ...item,
              stock: latestProduct.stock,
              quantity: safeQuantity,
            }
          : item,
      ),
    );
  }

  function openCheckout() {
    setIsCartOpen(false);
    navigate("/checkout");
  }

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => {
          setIsCartVisible(true);
          setIsCartOpen(true);
        }}
      />

      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              cartItems={cartItems}
              setCartItems={setCartItems}
              onProductClick={(product) => navigate(`/products/${product.id}`)}
            />
          }
        />

        <Route
          path="/shop"
          element={
            <Shop
              cartItems={cartItems}
              setCartItems={setCartItems}
              onProductClick={setSelectedProduct}
            />
          }
        />

        <Route
          path="/products/:productId"
          element={
            <ProductDetailsPage
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <Checkout
              cartItems={cartItems}
              onBackToShop={() => navigate("/")}
            />
          }
        />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/faq" element={<FAQ />} />

        <Route path="/shipping" element={<Shipping />} />

        <Route path="/returns" element={<Returns />} />

        <Route path="/privacy" element={<Privacy />} />

        <Route path="/terms" element={<Terms />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />

      {isCartVisible && (
        <Cart
          cartItems={cartItems}
          cartMessage={cartMessage}
          removeFromCart={removeFromCart}
          updateQuantity={updateQuantity}
          isOpen={isCartOpen}
          isCheckoutOpen={isCheckoutOpen}
          onClose={() => setIsCartOpen(false)}
          onCloseToCheckout={openCheckout}
          onCheckout={openCheckout}
        />
      )}
    </div>
  );
}

export default App;
