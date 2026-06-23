import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>年代印记</h3>
          <p>记录岁月的痕迹，感受时代的变迁</p>
        </div>
        <div className="footer-section">
          <h4>年代跨度</h4>
          <ul>
            <li>1940年代 - 抗战岁月</li>
            <li>1950年代 - 新中国曙光</li>
            <li>1960年代 - 火红年代</li>
            <li>1970年代 - 转折时期</li>
            <li>1980年代 - 改革开放</li>
            <li>1990年代 - 市场经济</li>
            <li>2000年代 - 数字时代</li>
            <li>2010年代 - 移动互联</li>
            <li>2020年代 - 新时代</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>关于我们</h4>
          <p>致力于收集和展示中国近现代以来的年画与海报艺术，让每一代人都能重温属于自己的时代记忆。</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} 年代印记 · 时代的视觉记忆</p>
      </div>
    </footer>
  );
}

export default Footer;