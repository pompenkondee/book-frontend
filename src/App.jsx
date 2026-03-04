import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [book, setBook] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://redesigned-goggles-wrgwwrx44945hg4qg-5000.app.github.dev/books');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setBook(result.books);
      } catch (err) {
        console.log("Error fetching data: ", err.message);
      }
    };

    fetchData();
  }, []);

  const filteredBooks = book.filter((b) =>
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-divider"></div>
        <h1>Anime Ebook Store</h1>
        <p className="subtitle">Curated Collection of Premium Manga & Light Novels</p>
        <div className="search-container">
          <input
            type="text"
            className="search-box"
            placeholder="Search by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="header-divider"></div>
      </header>
      <div className="books-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((b) => (
          <div key={b.id || b.title} className="book-card">
            <div className="book-image-container">
              <img src={b.image_url} alt={b.title} className="book-image" />
              <div className="card-overlay"></div>
            </div>
            <div className="book-info">
              <h3 className="book-title">{b.title}</h3>
              <p className="book-author">{b.author}</p>
              <p className="book-price">${b.price}</p>
              <button className="add-to-cart">Add to Collection</button>
            </div>
          </div>
        ))
        ) : (
          <div className="no-results">No books found. Try a different search.</div>
        )}
      </div>
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About</h3>
            <p>Premium anime ebook collection curated for enthusiasts worldwide.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Shop</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Connect</h3>
            <ul>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-divider"></div>
        <div className="footer-bottom">
          <p>&copy; 2026 Anime Ebook Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;