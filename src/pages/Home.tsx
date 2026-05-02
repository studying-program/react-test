import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">Welcome</span>
          <h1 className="hero-title">
            楽しく楽する<br />
            <span className="hero-accent">仕事体験</span>を
          </h1>
          <p className="hero-desc">
            革新的なアイデアと型にハマらない業務であなたのビジネススをサポートします。
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn-primary">お問い合わせ</Link>
            <Link to="/settings" className="btn-secondary">設定を見る</Link>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Team working"
            className="hero-img"
          />
        </div>
      </section>

      <section className="features">
        <div className="features-inner">
          <h2 className="section-title">主な特徴</h2>
          <p className="section-desc">シンプルかつ強力な機能を提供しています</p>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <h3>高速パフォーマンス</h3>
              <p>最新技術スタックで構築された超高速な動作を実現します。</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4l3 3" />
                </svg>
              </div>
              <h3>24時間対応</h3>
              <p>いつでもアクセス可能なサービスを提供しています。</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3>セキュリティ</h3>
              <p>エンタープライズグレードのセキュリティでデータを保護します。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta-inner">
          <h2>今すぐ始めましょう</h2>
          <p>ご質問やご要望はお気軽にお問い合わせください。</p>
          <Link to="/contact" className="btn-primary">コンタクトへ</Link>
        </div>
      </section>
    </div>
  );
}
