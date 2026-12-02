import { useState } from "react";

function ListingCard({ listing }) {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <article className="listing-card">
      <div className="listing-image-wrap">
        <img
          className="listing-image"
          src={listing.image}
          alt={listing.imageAlt}
        />
        <span className="listing-category">{listing.category}</span>
        <button
          className={`save-button${isSaved ? " is-saved" : ""}`}
          type="button"
          aria-label={isSaved ? `Unsave ${listing.title}` : `Save ${listing.title}`}
          aria-pressed={isSaved}
          onClick={() => setIsSaved((saved) => !saved)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          </svg>
        </button>
      </div>

      <div className="listing-details">
        <div className="listing-heading">
          <h2>{listing.title}</h2>
          <span className="rating">
            <span aria-hidden="true">★</span> {listing.rating}
          </span>
        </div>
        <p className="listing-location">{listing.location}</p>
        <p className="listing-price">
          <strong>${listing.pricePerNight}</strong> <span>night</span>
        </p>
      </div>
    </article>
  );
}

export default ListingCard;
