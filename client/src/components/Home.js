
import React from "react";
import "./Home.css";
import Carousel from "react-bootstrap/Carousel";
import { useNavigate } from "react-router-dom";

function Home() {
 const navigate = useNavigate();

  return (
  <div>
    <div>
      <Carousel fade indicators={true}>
        
        <Carousel.Item>
          <div className="slide slide1">
            <div className="overlay">
              <p className="small-title">Dernière collection</p>
              <h1>Table moderne et pots colorés</h1>
              <button onClick={() => navigate("/Nosproduit")} style={{ cursor: "pointer" }}>Découvrir la collection</button>
            </div>
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="slide slide2">
            <div className="overlay">
              <p className="small-title">Nouveau produit</p>
              <h1>Produits artisanaux faits main</h1>
              <button onClick={() => navigate("/Nosproduit")} style={{ cursor: "pointer" }}>Découvrir la collection </button>
            </div>
          </div>
        </Carousel.Item>

      </Carousel>
    </div>



  <div className="promo-section">
 
      
      <div className="promo-left">
        <div className="overlay1">
          <p className="discount-tag">Remise de 30 % </p>
          <p className="title-text">
            Fait main  
<br />Tapis naturel
          </p>
          <button>Achetez maintenant</button>
        </div>
      </div>
 
    
      <div className="promo-right">
 
        <div className="promo-card top">
          <div className="overlay1">
            <p className="discount-tag">Remise de 25 % </p>
            <p className="title-text">
              Jouets <br />décoratifs en bois
            </p>
            <a href="/">Achetez maintenant</a>
          </div>
        </div>
 
        <div className="promo-card bottom">
          <div className="overlay1">
            <p className="discount-tag">Remise de 20 % </p>
            <p className="title-text">
              Bois moderne<br />Collection
            </p>
            <a href="/">Achetez maintenant</a>
          </div>
        </div>
 
      </div> </div>






      <div>
   <div className="category-section">

      <Carousel indicators={false} interval={3000}>

        
        <Carousel.Item>
          <div className="cards-container">

            <div className="card-box">
              <img src="https://demo.webdigify.com/WCM05/WCM123_scented/wp-content/uploads/2024/12/categories-03.jpg" alt="" />
              <h3>Bougie d'abeille</h3>
            </div>

            <div className="card-box">
              <img src="https://demo.webdigify.com/WCM05/WCM123_scented/wp-content/uploads/2024/12/categories-01.jpg" alt="" />
              <h3>Bougie en pot</h3>
            </div>

            <div className="card-box">
              <img src="https://demo.webdigify.com/WCM05/WCM123_scented/wp-content/uploads/2024/12/categories-02.jpg" alt="" />
              <h3>Bougie flottante</h3>
            </div>

            <div className="card-box">
              <img src="https://demo.webdigify.com/WCM05/WCM123_scented/wp-content/uploads/2024/12/categories-04.jpg" alt="" />
              <h3>Bougie à plusieurs mèches</h3>
            </div>

          </div>
        </Carousel.Item>

      
        <Carousel.Item>
          <div className="cards-container">

            <div className="card-box">
              <img src="https://opencart.webdigify.com/OPC04/OPC107_craftic/image/cache/catalog/demo/theme/05_02-222x222.jpg" alt="" />
              <h3>Vase en porcelaine rose</h3>
            </div>

            <div className="card-box">
              <img src="https://opencart.webdigify.com/OPC04/OPC107_craftic/image/cache/catalog/demo/theme/18_02-800x800.jpg" alt="" />
              <h3>Bougeoirs de ferme en bois</h3>
            </div>

            <div className="card-box">
              <img src="https://opencart.webdigify.com/OPC04/OPC107_craftic/image/cache/catalog/demo/theme/10_-04-222x222.jpg" alt="" />
              <h3>Pots de fleurs en ciment</h3>
            </div>

            <div className="card-box">
              <img src="https://opencart.webdigify.com/OPC04/OPC107_craftic/image/cache/catalog/demo/theme/15_02-222x222.jpg" alt="" />
              <h3>Vase en céramique blanche</h3>
            </div>

          </div>
        </Carousel.Item>

      </Carousel>

    </div>
</div>







  <section className="category-section">
      <h2 className="section-title">Acheter par catégorie</h2>

      <div className="category-container">

        <div className="category-card">
          <img
            src="https://gmar.tn/wp-content/uploads/2025/07/3-5.jpg"
            alt="Arts"
          />
          <div className="card-info">
            <h3>Couffins</h3>
          <p onClick={() => navigate("/Nosproduit")} style={{ cursor: "pointer" }}>
  Voir tout
</p>
          </div>
        </div>

        <div className="category-card">
          <img
            src="data:image/jpeg;base64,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"
            alt="Candles"
          />
          <div className="card-info">
            <h3>Céramiques</h3>
       <p onClick={() => navigate("/Nosproduit")} style={{ cursor: "pointer" }}>
  Voir tout
</p>
          </div>
        </div>

        <div className="category-card">
          <img
            src="https://darido.tn/cdn/shop/files/DARIDO_240605_dsc02604.jpg?v=1717763625&width=990"
            alt="Furniture"
          />
          <div className="card-info">
            <h3>Produits en bois</h3>
             <p onClick={() => navigate("/Nosproduit")} style={{ cursor: "pointer" }}>
  Voir tout
</p>
          </div>
        </div>

        <div className="category-card">
          <img
            src="http://www.artisansdart.tn/5411/tissage-mural.jpg"
            alt="Flower Crafts"
          />
          <div className="card-info">
            <h3>Tapisserie</h3>
             <p onClick={() => navigate("/Nosproduit")} style={{ cursor: "pointer" }}>
  Voir tout
</p>
          </div>
        </div>

        <div className="category-card">
          <img
            src="https://api.elkhomssa.com/assets/26ff16ed-ad01-441e-8300-80c2dbd17d46?width=800&height=800&fit=cover"
            alt="Home Decor"
          />
          <div className="card-info">
            <h3>Bijoux</h3>
              <p onClick={() => navigate("/Nosproduit")} style={{ cursor: "pointer" }}>
  Voir tout
</p>
          </div>
        </div>

      </div>
    </section>


<div className="features-banner">

      <div className="feat-item">
        <div className="feat-icon">
          <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="18" width="28" height="16" rx="2"/>
            <path d="M31 24h6l4 6v4h-10V24z"/>
            <circle cx="10" cy="36" r="3"/>
            <circle cx="34" cy="36" r="3"/>
            <path d="M8 18v-4a2 2 0 012-2h14a2 2 0 012 2v4"/>
            <text x="12" y="29" fontSize="6" fill="white" stroke="none" fontFamily="Georgia" fontWeight="700">FREE</text>
          </svg>
        </div>
        <p className="feat-title">Livraison Gratuite</p>
        <p className="feat-sub">A partir de 98 DT d'achats</p>
      </div>

      <div className="feat-item">
        <div className="feat-icon">
          <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="6" y="10" width="32" height="22" rx="3"/>
            <path d="M6 16h32"/>
            <circle cx="30" cy="28" r="7" fill="#c9c6c4" stroke="white" strokeWidth="1.5"/>
            <path d="M27 28a3 3 0 106 0 3 3 0 00-6 0"/>
          </svg>
        </div>
        <p className="feat-title">Paiement Sécurisé</p>
        <p className="feat-sub">Transactions 100% sécurisées</p>
      </div>

      <div className="feat-item">
        <div className="feat-icon">
          <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 12a2 2 0 012-2h28a2 2 0 012 2v20a2 2 0 01-2 2H8a2 2 0 01-2-2V12z"/>
            <path d="M6 14l16 12L38 14"/>
            <circle cx="22" cy="19" r="3"/>
          </svg>
        </div>
        <p className="feat-title">Carte de Voeux</p>
        <p className="feat-sub">Avec votre message personnalisé</p>
      </div>

      <div className="feat-item">
        <div className="feat-icon">
          <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="18" width="26" height="18" rx="2"/>
            <path d="M14 18v-4a8 8 0 0116 0v4"/>
            <path d="M22 26v4"/>
            <circle cx="22" cy="25" r="2"/>
            <path d="M6 10c2-3 5-4 8-3M38 10c-2-3-5-4-8-3"/>
          </svg>
        </div>
        <p className="feat-title">Cadeau Surprise</p>
        <p className="feat-sub">Emballage cadeau offert</p>
      </div>

      <div className="feat-item">
        <div className="feat-icon">
          <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 8h8l3 8-4 2a22 22 0 009 9l2-4 8 3v8a2 2 0 01-2 2C16 36 8 20 8 10a2 2 0 012-2z"/>
            <path d="M28 8a8 8 0 010 16"/>
            <circle cx="28" cy="16" r="1.5" fill="white" stroke="none"/>
          </svg>
        </div>
        <p className="feat-title">Service Clients</p>
        <p className="feat-sub">+216 98 761 165</p>
      </div>

    </div>
        </div>
    

    
  );
}

export default Home;