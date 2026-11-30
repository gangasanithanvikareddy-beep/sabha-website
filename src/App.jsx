
import Navbar from "./components/Navbar";
import {
  ArrowDown,
  ArrowUpRight,
} from "lucide-react";
import "./App.css";

function App() {
  return (
    <main id="home">
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-top">
          <p>INDEPENDENT COFFEE CULTURE</p>
          <p>FILM NAGAR, HYDERABAD — INDIA</p>
        </div>

        <div className="hero-content">
          <div className="hero-heading">
            <p className="eyebrow">
              SPECIALTY COFFEE · FOOD · FILM NAGAR
            </p>

            <h1>
              COFFEE
              <br />
              MEETS
              <br />
              CHARACTER<span>.</span>
            </h1>

            <p className="hero-description">
              Specialty coffee, thoughtfully prepared.
              <br />
              Good food. A space worth experiencing.
            </p>

            <div className="hero-actions">
              <a href="#menu" className="primary-btn">
                EXPLORE THE MENU
                <ArrowUpRight size={17} />
              </a>

              <a href="#about" className="text-btn">
                DISCOVER SABHĀ
                <ArrowDown size={16} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="image-label">
              <span>01 — THE EXPERIENCE</span>
              <span>FILM NAGAR</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <p>GOOD COFFEE. GOOD COMPANY.</p>
          <p>SCROLL TO EXPLORE ↓</p>
        </div>
      </section>

      
{/* BRAND STRIP */}
<div className="brand-strip">
  <div className="brand-strip-track">
    {[1, 2].map((item) => (
      <div className="brand-strip-group" key={item}>
        <span>SPECIALTY COFFEE</span>
        <span>✳</span>
        <span>GOOD FOOD</span>
        <span>✳</span>
        <span>BETTER MOMENTS</span>
        <span>✳</span>
        <span>COFFEE CULTURE</span>
        <span>✳</span>
      </div>
    ))}
  </div>
</div>

      {/* EXPERIENCE SECTION */}
      <section className="experience" id="about">
        <div className="experience-left">
          <p className="eyebrow">
            02 — THE SABHĀ EXPERIENCE
          </p>

          <h2>
            MORE THAN
            <br />
            YOUR USUAL
            <br />
            <span>COFFEE STOP.</span>
          </h2>
        </div>

        
<div className="experience-right">
  <div className="experience-visual">
    <div className="experience-visual-label">
      <span>THE SABHĀ WAY</span>
      <span>02 / 05</span>
    </div>
  </div>

  <p className="experience-text">
    A place to slow down, discover something new
    and enjoy the little moments that make a day
    memorable.
  </p>

  <div className="experience-details">
    <div>
      <span>01</span>
      <p>Specialty Coffee</p>
    </div>

    <div>
      <span>02</span>
      <p>Thoughtful Flavours</p>
    </div>

    <div>
      <span>03</span>
      <p>A Distinctive Space</p>
    </div>
  </div>
</div>

      </section>

      {/* MENU SECTION */}
      <section className="menu-section" id="menu">
        <div className="menu-intro">
          <p className="eyebrow">
            03 — EXPLORE THE MENU
          </p>

          <h2>
            GOOD TASTE.
            <br />
            NO ORDINARY
            <br />
            MOMENTS<span>.</span>
          </h2>

          <p className="menu-description">
            From carefully crafted coffee to food worth
            slowing down for. Find your next favourite.
          </p>
        </div>

        <div className="menu-feature">
          <div className="menu-feature-image">
            <span>THE COFFEE EDIT — 01</span>
          </div>

          <div className="menu-feature-info">
            <p className="eyebrow">A SABHĀ FAVOURITE</p>

            <h3>
              SABHĀ
              <br />
              COLD COFFEE
            </h3>

            <p>
              A creamy cold coffee finished with
              in-house frappe and coffee whipped cream.
            </p>
          </div>
        </div>

        <div className="menu-list">
          <div className="menu-list-heading">
            <span>02 — THE MENU</span>
            <span>A WORLD OF FLAVOURS</span>
          </div>

          <div className="menu-row">
            <span>01</span>
            <h3>CLASSIC COFFEE</h3>
            <p>
              Espresso · Cappuccino · Flat White · Cortado
            </p>
          </div>

          <div className="menu-row">
            <span>02</span>
            <h3>ICED SIGNATURES</h3>
            <p>
              SABHĀ Vietnamese · Wild Honey Iced Latte · Mont Blanc
            </p>
          </div>

          <div className="menu-row">
            <span>03</span>
            <h3>MATCHA</h3>
            <p>
              Matcha Latte · Boujeecha · Yuzu Tonic Matcha
            </p>
          </div>

          <div className="menu-row">
            <span>04</span>
            <h3>CRÈME & MORE</h3>
            <p>
              SABHĀ Cold Coffee · Hazelnut Cold Coffee · Chocolate Cold Coffee
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="gallery-section" id="space">
        <div className="gallery-heading">
          <p className="eyebrow">
            04 — THE SPACE
          </p>

          <h2>
            A LITTLE
            <br />
            MORE THAN
            <br />
            COFFEE<span>.</span>
          </h2>

          <p>
            Thoughtful details. Beautiful flavours.
            Everyday moments worth remembering.
          </p>
        </div>

        <div className="gallery-grid">
          <div className="gallery-image gallery-image-one">
            <span>01 — THE ART OF COFFEE</span>
          </div>

          <div className="gallery-image gallery-image-two">
            <span>02 — SLOW MORNINGS</span>
          </div>

          <div className="gallery-image gallery-image-three">
            <span>03 — SOMETHING DELICIOUS</span>
          </div>
        </div>

        <p className="gallery-note">
          A VISUAL MOODBOARD — IMAGES FOR ILLUSTRATIVE PURPOSES
        </p>
      </section>

      {/* VISIT SECTION */}
      <section className="visit-section" id="visit">
        <div className="visit-left">
          <p className="eyebrow">
            05 — COME FIND US
          </p>

          <h2>
            YOUR NEXT
            <br />
            COFFEE
            <br />
            <span>MOMENT.</span>
          </h2>

          <p className="visit-tagline">
            Good coffee is closer than you think.
          </p>
        </div>

        <div className="visit-right">
          <p className="visit-label">FIND SABHĀ</p>

          <h3>SABHĀ Specialty Coffee</h3>

          <p className="visit-address">
            381, Road No. 82,
            <br />
            Phase III, Film Nagar,
            <br />
            Jubilee Hills, Hyderabad,
            <br />
            Telangana 500096, India.
          </p>

          <div className="visit-information">
            <div>
              <span>OPENING HOURS</span>
              <p>Monday – Sunday</p>
              <p>7:00 AM – 11:00 PM</p>
            </div>

            <div>
              <span>CALL US</span>
              <a href="tel:+918847476767">
                +91 88474 76767
              </a>
            </div>

            <div>
              <span>FOLLOW ALONG</span>
              <a
                href="https://www.instagram.com/sabhacoffee/"
                target="_blank"
                rel="noreferrer"
              >
                @sabhacoffee
              </a>
            </div>
          </div>

          <div className="visit-actions">
            <a
              href="https://www.google.com/maps/search/?api=1&query=SABHA+Specialty+Coffee+Film+Nagar+Hyderabad"
              target="_blank"
              rel="noreferrer"
              className="visit-link"
            >
              GOOGLE MAPS
              <ArrowUpRight size={17} />
            </a>

            <a
              href="tel:+918847476767"
              className="visit-secondary"
            >
              CALL THE CAFÉ
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="footer-logo">
          SABHĀ<span>.</span>
        </a>

        <p>GOOD COFFEE. GOOD COMPANY.</p>

        <a href="#home" className="back-to-top">
          BACK TO TOP ↑
        </a>

        <div className="footer-bottom">
          <span>FILM NAGAR, HYDERABAD</span>
          <span>© SABHĀ SPECIALTY COFFEE</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
