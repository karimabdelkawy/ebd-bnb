import Header from "./components/Header";
import ListingCard from "./components/ListingCard";
import listings from "./data/listings";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow">A little closer to everywhere</p>
          <h1 id="page-title">
            Find a place
            <br />
            <span>to feel at home.</span>
          </h1>
          <p className="intro-copy">
            One-of-a-kind stays, picked for the way you want to get away.
          </p>
          <a className="explore-button" href="#stays">
            Explore stays <span aria-hidden="true">↓</span>
          </a>
          <div className="intro-decoration" aria-hidden="true">
            <span>EGYPT</span>
            <span className="decoration-line" />
            <span>30°02&apos;N 31°14&apos;E</span>
          </div>
        </section>

        <section className="stays-section" id="stays" aria-labelledby="stays-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Places worth the journey</p>
              <h2 id="stays-title">Stays we love</h2>
            </div>
            <p className="section-note">A few good places to start.</p>
          </div>

          <div className="listing-grid">
            {listings.map((listing) => (
              <ListingCard key={listing._id} listing={listing} />
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="brand footer-brand" href="/" aria-label="EBD BNB home">
          <span className="brand-mark" aria-hidden="true">
            e
          </span>
          <span>EBD BNB</span>
        </a>
        <p>Made for finding your somewhere.</p>
        <span>© 2026 EBD BNB</span>
      </footer>
    </>
  );
}

export default App;
