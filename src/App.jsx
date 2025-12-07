import "./App.css";

function App() {
  const products = [
    {
      product: "flash t-shirt",
      price: 27.5,
      category: "t-shirts",
      bestSeller: false,
      image: "https://barcelonacodeschool.com/files/currfiles/flash_tshirt.jpg",
      onSale: true,
    },
    {
      product: "ironman t-shirt",
      price: 22.5,
      category: "t-shirts",
      bestSeller: true,
      image:
        "https://barcelonacodeschool.com/files/currfiles/ironman_tshirt.png",
      onSale: false,
    },
    {
      product: "superman hat",
      price: 13.9,
      category: "hats",
      bestSeller: true,
      image:
        "https://barcelonacodeschool.com/files/currfiles/superman_hat.jpeg",
      onSale: false,
    },
  ];

  const allProducts = products;
  const bestSellers = products.filter((item) => item.bestSeller === true);

  return (
    <div>
      <header>
        <div className="main-header">
          <div className="logo">Chalkd</div>

          <nav className="nav-links">
            <a href="#">HOME</a>
            <a href="#" className="active">
              SHOP
            </a>
            <a href="#">CUSTOM</a>
            <a href="#">CORPORATE</a>
            <a href="#">CONTACT</a>
          </nav>

          <div className="cart">CART (0)</div>
        </div>
      </header>
      <main className="page-container">
        <h1>All Products</h1>
        <div className="product-grid-3">
          {allProducts.map((item, index) => {
            return (
              <div className="product-card" key={index}>
                <img src={item.image} alt={item.product}></img>
                <p>{item.product}</p>
                <p> $ {item.price}</p>
                {item.onSale && <span className="sale-badge">ON SALE</span>}
              </div>
            );
          })}
        </div>

        <h1>Best Sellers</h1>
        <div className="product-grid-2">
          {bestSellers.map((item, index) => {
            return (
              <div className="product-card" key={index}>
                <img src={item.image} alt={item.product}></img>
                <p>{item.product}</p>
                <p> $ {item.price}</p>
                {item.onSale && <span className="sale-badge">ON SALE</span>}
              </div>
            );
          })}
        </div>
      </main>
      <footer>
        <p>All rights reserved</p>
      </footer>
    </div>
  );
}

export default App;
