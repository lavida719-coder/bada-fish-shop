const categories = [
  { icon: "◉", title: "제철 생선", text: "구이와 조림에 잘 어울리는 생선을 살펴보세요." },
  { icon: "✺", title: "바다 해산물", text: "조개와 문어 등 다양한 해산물 품목을 둘러보세요." },
  { icon: "⌁", title: "손질 안내", text: "손질이나 보관 방법이 궁금할 때 확인할 수 있어요." },
];

const products = [
  { name: "고등어", tag: "구이·조림", color: "blue", art: "🐟" },
  { name: "참조기", tag: "구이·찜", color: "coral", art: "🐠" },
  { name: "제철 조개", tag: "탕·찜", color: "sand", art: "🦪" },
];

function FishIllustration() {
  return (
    <div className="hero-art" aria-label="바다 물결과 생선 일러스트" role="img">
      <div className="art-sun" />
      <svg className="art-wave wave-back" viewBox="0 0 760 220" aria-hidden="true">
        <path d="M0 97c104-45 152 57 262 18 90-32 142-87 251-45 93 36 145 15 247-22v172H0z" />
      </svg>
      <svg className="art-wave wave-front" viewBox="0 0 760 220" aria-hidden="true">
        <path d="M0 114c98-38 159 25 258 12 118-15 135-84 263-46 94 28 137 33 239-2v142H0z" />
      </svg>
      <div className="fish-stamp">
        <svg viewBox="0 0 240 150" aria-hidden="true">
          <path d="M29 76c25-34 67-50 119-40 24 5 42 18 58 40-16 22-34 35-58 40-52 10-94-6-119-40Z" fill="#fffdf7" />
          <path d="m27 76-24-24v48z" fill="#c7eee4" />
          <path d="M87 45c8 18 8 44 0 62M120 38c8 22 8 54 0 76" fill="none" stroke="#a7d8cc" strokeWidth="5" strokeLinecap="round" />
          <circle cx="177" cy="68" r="5" fill="#123d4b" />
          <path d="M175 86c12 7 22 7 32 0" fill="none" stroke="#e78f73" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
      <span className="art-label label-top">오늘의 바다</span>
      <span className="art-label label-bottom">신선한 한 끼를 골라보세요</span>
      <span className="bubble bubble-one" />
      <span className="bubble bubble-two" />
      <span className="bubble bubble-three" />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="AI 생선가게 홈">
          <span className="brand-mark">魚</span>
          <span>AI 생선가게</span>
        </a>
        <nav className="main-nav" aria-label="주요 메뉴">
          <a href="#items">품목 둘러보기</a>
          <a href="#guide">이용 안내</a>
          <a href="#store">매장 정보</a>
        </nav>
        <a className="header-cta" href="#items">오늘의 품목 보기 <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> 바다의 맛을 가까이</p>
          <h1>오늘 식탁에,<br /><em>바다의 맛을</em></h1>
          <p className="hero-description">생선과 해산물을 편하게 둘러보고, 우리 집 식탁에 어울리는 한 끼를 찾아보세요.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#items">품목 둘러보기 <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="#guide">이용 방법 보기</a>
          </div>
          <div className="hero-note"><span className="note-icon">✦</span><span>필요한 품목과 손질 방법을<br className="mobile-break" /> 한눈에 확인할 수 있어요.</span></div>
        </div>
        <FishIllustration />
        <div className="hero-index"><span>01</span><i /> 신선한 바다 한 상</div>
      </section>

      <section className="category-band" id="guide">
        <div className="section-wrap category-grid">
          {categories.map((item, index) => (
            <article className="category-item" key={item.title}>
              <span className={`category-icon icon-${index}`}>{item.icon}</span>
              <div><h2>{item.title}</h2><p>{item.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="items-section section-wrap" id="items">
        <div className="section-heading">
          <div><p className="eyebrow">FRESH PICKS</p><h2>무엇을 찾으세요?</h2></div>
          <p>아래 품목은 사이트 구성 예시입니다.<br />실제 판매 품목과 가격은 매장 정보에 맞춰 등록할 수 있어요.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className={`product-art ${product.color}`}><span>{product.art}</span><small>AI FISH SHOP</small></div>
              <div className="product-info"><div><h3>{product.name}</h3><p>{product.tag}</p></div><span className="product-plus" aria-hidden="true">＋</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="flow-section">
        <div className="section-wrap flow-content">
          <div><p className="eyebrow light">EASY TO FIND</p><h2>고르고, 확인하고,<br />맛있게 즐기세요.</h2></div>
          <ol className="flow-list">
            <li><span>01</span><div><b>원하는 품목 찾기</b><p>생선과 해산물 목록을 살펴보세요.</p></div></li>
            <li><span>02</span><div><b>매장 정보 확인하기</b><p>운영 정보가 등록되면 주문 방법을 확인할 수 있어요.</p></div></li>
            <li><span>03</span><div><b>신선한 한 끼 준비하기</b><p>손질 및 보관 안내도 함께 확인해 보세요.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="store-section section-wrap" id="store">
        <div className="store-card">
          <div className="store-icon">⌂</div>
          <div className="store-copy"><p className="eyebrow">VISIT & CONTACT</p><h2>매장 정보</h2><p>주소, 영업시간, 전화번호를 등록하면 방문 안내와 주문 문의를 연결할 수 있습니다.</p></div>
          <span className="store-status">운영 정보 등록 전</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-wrap footer-inner"><a className="brand footer-brand" href="#top"><span className="brand-mark">魚</span><span>AI 생선가게</span></a><p>오늘 식탁에, 바다의 맛을.</p><small>© 2026 AI 생선가게</small></div>
      </footer>
    </main>
  );
}
