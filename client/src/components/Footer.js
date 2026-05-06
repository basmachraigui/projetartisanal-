import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

    
      <div className="footer-main">

        
        <div className="footer-col footer-contact">
          <h4>Contacte Info</h4>
          <p>99 rue Med Ali. XY, Gabès 6000,<br />Tunis.</p>
          <p>+216 20 982 961</p>
          <p>basmahandmade@gmail.com</p>

          <div className="footer-socials">
            <a href="" aria-label="Facebook">f</a>
            <a href="" aria-label="X (Twitter)">𝕏</a>
            <a href="" aria-label="Google">G</a>
            <a href="" aria-label="Instagram">&#9678;</a>
          </div>
        </div>

        
        <div className="footer-col">
          <h4>Information</h4>
          <ul className="footer-links">
            <li><a href="">À propos de nous</a></li>
            <li><a href="">Informations sur la livraison</a></li>
            <li><a href="">Politique de confidentialité</a></li>
            <li><a href="">Termes  & Conditions</a></li>
          </ul>
        </div>

        
        <div className="footer-col">
          <h4>Extras</h4>
          <ul className="footer-links">
            <li><a href="">Marques</a></li>
            <li><a href="">Certificats-cadeaux</a></li>
            <li><a href="">Affiliation</a></li>
            <li><a href="">Promotions</a></li>
          </ul>
        </div>

        
        <div className="footer-col">
          <h4>Notre Compte</h4>
          <ul className="footer-links">
            <li><a href="">Mon Compte</a></li>
            <li><a href="">Historique des commandes</a></li>
            <li><a href="">Liste de souhaits</a></li>
            <li><a href="">nous letter</a></li>
          </ul>
        </div>

      </div>

    
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>
            Propulsé par <span>OpenCart</span> Craftic – Boutique d'art et d'artisanat © 2026
          </p>   

          <div className="footer-payments">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYDiyxQE_8uZZAsLMAU6fI0Pqqd00ikqsuqg&s" alt="Visa" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/MasterCard_Logo.svg" alt="Mastercard" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg" alt="Amex" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" />
          </div>
        </div>
      </div>
 
    </footer>
  );
};

export default Footer;