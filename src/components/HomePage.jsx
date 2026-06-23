import { useState } from 'react';
import './HomePage.css';
import decades from '../data/posters';

function HomePage() {
  const [selectedDecade, setSelectedDecade] = useState(null);
  const [hoveredPoster, setHoveredPoster] = useState(null);
  const [selectedPoster, setSelectedPoster] = useState(null);
  const [selectedPosterDecade, setSelectedPosterDecade] = useState(null);
  const [imageErrors, setImageErrors] = useState({});
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handlePosterClick = (poster, decade) => {
    setSelectedPoster(poster);
    setSelectedPosterDecade(decade);
  };

  const closeModal = () => {
    setSelectedPoster(null);
    setSelectedPosterDecade(null);
    setIsFullscreen(false);
  };

  const handleImageError = (posterId) => {
    setImageErrors(prev => ({ ...prev, [posterId]: true }));
  };

  const handleImageLoad = (posterId) => {
    setImageErrors(prev => ({ ...prev, [posterId]: false }));
  };

  const toggleFullscreen = () => {
    setIsFullscreen(prev => !prev);
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h2>时光画廊</h2>
          <p>穿越半个多世纪的视觉记忆，感受每个时代独特的艺术魅力</p>
        </div>
      </div>

      <div className="decades-container">
        {decades.map((decade) => (
          <div
            key={decade.id}
            className={`decade-card ${selectedDecade === decade.id ? 'expanded' : ''}`}
            onClick={() => setSelectedDecade(selectedDecade === decade.id ? null : decade.id)}
          >
            <div 
              className="decade-header" 
              style={{ background: decade.bgGradient }}
            >
              <div className="decade-info">
                <span className="decade-badge">{decade.name}</span>
                <h3 className="decade-title">{decade.title}</h3>
                <p className="decade-desc">{decade.description}</p>
              </div>
              <div className="decade-arrow">
                {selectedDecade === decade.id ? '▼' : '▲'}
              </div>
            </div>

            {selectedDecade === decade.id && (
              <div className="posters-grid">
                {decade.posters.map((poster) => (
                  <div
                    key={poster.id}
                    className={`poster-card ${hoveredPoster === poster.id ? 'hovered' : ''}`}
                    onMouseEnter={() => setHoveredPoster(poster.id)}
                    onMouseLeave={() => setHoveredPoster(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePosterClick(poster, decade);
                    }}
                  >
                    <div className="poster-image-container">
                      {imageErrors[poster.id] ? (
                        <div className="poster-fallback" style={{ background: decade.bgGradient }}>
                          <span className="poster-fallback-icon">🖼️</span>
                          <span className="poster-fallback-text">{poster.title}</span>
                        </div>
                      ) : (
                        <>
                          <img 
                            src={poster.imageUrl} 
                            alt={poster.title} 
                            className="poster-image"
                            onError={() => handleImageError(poster.id)}
                            onLoad={() => handleImageLoad(poster.id)}
                          />
                          <div className="poster-loading">
                            <div className="loader"></div>
                          </div>
                        </>
                      )}
                    </div>
                    <div className="poster-info">
                      <h4>{poster.title}</h4>
                      <span className="poster-year">{poster.year}年</span>
                      <p className="poster-desc">{poster.description}</p>
                      <span className="poster-style">风格：{poster.style}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedPoster && selectedPosterDecade && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-image-container">
              {imageErrors[selectedPoster.id] ? (
                <div className="modal-fallback" style={{ background: selectedPosterDecade.bgGradient }}>
                  <span className="modal-fallback-icon">🖼️</span>
                  <span className="modal-fallback-text">{selectedPoster.title}</span>
                </div>
              ) : (
                <>
                  <img 
                    src={selectedPoster.imageUrl} 
                    alt={selectedPoster.title} 
                    className="modal-image"
                    onError={() => handleImageError(selectedPoster.id)}
                    onLoad={() => handleImageLoad(selectedPoster.id)}
                    onDoubleClick={toggleFullscreen}
                  />
                  <div className="modal-loading">
                    <div className="loader"></div>
                  </div>
                  <div className="fullscreen-hint">双击图片全屏查看</div>
                </>
              )}
            </div>
            <div className="modal-info">
              <span className="modal-decade">{selectedPosterDecade.name}</span>
              <h3 className="modal-title">{selectedPoster.title}</h3>
              <span className="modal-year">{selectedPoster.year}年</span>
              <p className="modal-desc">{selectedPoster.description}</p>
              <span className="modal-style">艺术风格：{selectedPoster.style}</span>
            </div>
          </div>
        </div>
      )}

      {isFullscreen && selectedPoster && (
        <div className="fullscreen-overlay" onClick={toggleFullscreen}>
          <img 
            src={selectedPoster.imageUrl} 
            alt={selectedPoster.title} 
            className="fullscreen-image"
          />
          <div className="fullscreen-info">
            <h3>{selectedPoster.title}</h3>
            <p>{selectedPoster.year}年 · {selectedPosterDecade.name}</p>
          </div>
          <div className="fullscreen-close-hint">点击任意位置退出全屏</div>
        </div>
      )}
    </div>
  );
}

export default HomePage;