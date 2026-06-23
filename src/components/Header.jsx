import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">🎨</span>
          <h1 className="logo-text">年代印记</h1>
        </div>
        <p className="tagline">从1940年代到当下 · 年画与海报的时代记忆</p>
      </div>
    </header>
  );
}

export default Header;