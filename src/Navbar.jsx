import React from "react";
import "./Navbar.css";

function Navbar() {
  const categories = [
    "Ac",
    "Books",
    "Computers",
    "Fridge",
    "Furniture",
    "Kitchen",
    "Men Wear",
    "Mobiles",
    "New Mobiles",
    "Speakers",
    "Tv",
    "Watch",
    "Women Wear",
  ];

  // Scroll to matching <h2> text (no need for unique IDs)
  const scrollToCategory = (category) => {
    const headings = document.querySelectorAll("h2#mall"); // all your h2 tags
    for (const h2 of headings) {
      if (h2.textContent.trim().toLowerCase() === category.toLowerCase()) {
        h2.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
  };

  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    const found = categories.find((cat) =>
      cat.toLowerCase().includes(query)
    );
    if (found) {
      scrollToCategory(found);
    }
  };

  return (
    <div className="navbar">
      <div className="logo"> Mana-Mart🧺 </div>

      <input
        type="text"
        className="search-bar"
        placeholder="Search category..."
        onChange={handleSearch}
      />

      <div className="nav-links">
        {categories.map((cat, i) => (
          <button key={i} onClick={() => scrollToCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Navbar;