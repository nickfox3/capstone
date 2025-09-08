import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/Shop.css";

function Shop() {
  // =========================
  // STATE VARIABLES
  // =========================

  // Stores all comics fetched from the backend
  const [comics, setComics] = useState([]);

  // Controls whether the sidebar (filters) is visible
  const [showSidebar, setShowSidebar] = useState(true);

  // Stores the list of genres the user has selected
  const [selectedGenres, setSelectedGenres] = useState([]);

  // Stores the list of publisher IDs the user has selected
  const [selectedPublishers, setSelectedPublishers] = useState([]);

  // Stores the maximum price the user has chosen in the price filter
  const [maxPrice, setMaxPrice] = useState(25); // Default set high so all comics show initially

  // Used for programmatic navigation (e.g., go to Cart page)
  const navigate = useNavigate();


  // =========================
  // FETCH COMICS FROM BACKEND
  // =========================
  useEffect(() => {
    // Fetch all comics from the backend API
    fetch("http://localhost:8080/api/comics")
      .then((res) => {
        // If HTTP status is not OK, throw an error
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        console.log("Fetched comics:", data); // Debug log to check API data
        setComics(data); // Save the comics to state
      })
      .catch((err) => console.error("Error fetching comics:", err));
  }, []); // Empty dependency array → runs only once on mount


  // =========================
  // ADD ITEM TO CART
  // =========================
  const addToCart = (comic) => {
    // Get existing cart from local storage, or start with an empty array
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Add the selected comic to the cart with quantity 1
    cart.push({ ...comic, quantity: 1 });

    // Save the updated cart back to local storage
    localStorage.setItem("cart", JSON.stringify(cart));

    // Navigate user to the cart page
    navigate("/cart");
  };


  // =========================
  // NAVIGATE TO COMIC DETAILS
  // =========================
  const goToDetails = (comic) => {
    // Pass the whole comic object via route state for instant render in ComicDetail
    // NOTE: route path matches your existing config: /comic/:comicId
    navigate(`/comic/${comic.id}`, { state: { comic } });
  };


  // =========================
  // FILTER HANDLERS
  // =========================

  // Toggles a genre in the selectedGenres array
  const handleGenreChange = (genre) => {
    setSelectedGenres((prev) =>
      prev.includes(genre)
        ? prev.filter((g) => g !== genre) // Remove if already selected
        : [...prev, genre]               // Add if not selected
    );
  };

  // Toggles a publisher ID in the selectedPublishers array
  const handlePublisherChange = (publisherId) => {
    setSelectedPublishers((prev) =>
      prev.includes(publisherId)
        ? prev.filter((p) => p !== publisherId) // Remove if already selected
        : [...prev, publisherId]               // Add if not selected
    );
  };


  // =========================
  // FILTERING LOGIC
  // =========================
  const filteredComics = comics.filter((comic) => {
    // ✅ Genre match:
    // If no genres are selected, accept all comics
    // Otherwise, accept only comics whose genre matches a selected genre
    const genreMatch =
      selectedGenres.length === 0 || selectedGenres.includes(comic.genre);

    // ✅ Publisher match:
    // If no publishers are selected, accept all comics
    // Otherwise, accept only comics whose publisherId matches a selected publisher
    const publisherMatch =
      selectedPublishers.length === 0 ||
      selectedPublishers.includes(comic.publisherId);

    // ✅ Price match:
    // Accept only comics priced at or below maxPrice
    const priceMatch = comic.price <= maxPrice;

    // ✅ Final decision:
    // Comic must match ALL active filters
    return genreMatch && publisherMatch && priceMatch;
  });


  // =========================
  // JSX RENDER
  // =========================
  return (
    <div className="shop-page">
      {/* Sidebar toggle button */}
      <button
        className="sidebar-toggle floating"
        onClick={() => setShowSidebar(!showSidebar)}
      >
        {showSidebar ? "🡨 Hide Filters" : "🡪 Show Filters"}
      </button>

      {/* Sidebar with filter controls */}
      <aside className={`sidebar ${showSidebar ? "open" : "closed"}`}>
        <h2>Filters</h2>

        {/* Genre Filter */}
        <div className="filter-group">
          <h4>Genre</h4>
          {["Action", "Sci-Fi", "Thriller", "Fantasy", "Adventure", "Horror"].map((genre) => (
            <label key={genre}>
              <input
                type="checkbox"
                checked={selectedGenres.includes(genre)}
                onChange={() => handleGenreChange(genre)}
              />
              {genre}
            </label>
          ))}
        </div>

        {/* Publisher Filter */}
        <div className="filter-group">
          <h4>Publisher</h4>
          {[
            { id: 1, name: "Marvel" },
            { id: 2, name: "DC" },
            { id: 3, name: "Image" },
            { id: 4, name: "Dark Horse" },
            { id: 5, name: "Hellboy Comics" },
          ].map((pub) => (
            <label key={pub.id}>
              <input
                type="checkbox"
                checked={selectedPublishers.includes(pub.id)}
                onChange={() => handlePublisherChange(pub.id)}
              />
              {pub.name}
            </label>
          ))}
        </div>

        {/* Price Filter */}
        <div className="filter-group">
          <h4>Price</h4>
          <input
            type="range"
            min="1"
            max="25"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
          <p>Up to ${maxPrice.toFixed(2)}</p>
        </div>
      </aside>

      {/* Comics grid display */}
      <main className="comics-grid">
        <h2>Available Comics</h2>
        <div className="grid">
          {filteredComics.length > 0 ? (
            // Loop through filtered comics and display each one
            filteredComics.map((comic) => (
              <div
                key={comic.id}
                className="comic-card"
                style={{ cursor: "pointer" }}
              >
                {/* Clicking the top area navigates to the details page */}
                <div onClick={() => goToDetails(comic)}>
                  <img src={comic.imageUrl} alt={comic.title} />
                  <h3>{comic.title}</h3>
                  <p>${comic.price.toFixed(2)}</p>
                </div>

                {/* Add to Cart remains separate and does NOT navigate */}
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent card click from firing
                    addToCart(comic);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            ))
          ) : (
            <p>No comics match your filters.</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default Shop;
