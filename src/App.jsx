import {
  advantages,
  contactItems,
  hero,
  IconSet,
  introFacts,
  navItems,
  productLines,
  teamName,
} from './data/siteContent.js';
import SideRays from './components/SideRays.jsx';
import FloatingLines from './components/FloatingLines.jsx';
import GlassIcons from './components/GlassIcons.jsx';
import MotionDirector from './components/MotionDirector.jsx';

const { ArrowRight, BadgeCheck, Factory, Fish, Snowflake, Sparkles } = IconSet;

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="八“鲜”过海团队首页">
        <span>
          <strong className="brand-art">八“鲜”过海</strong>
          <small className="brand-subtitle">蛇蟠岛海鲜产品介绍</small>
        </span>
      </a>
      <nav className="site-nav" aria-label="主导航">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="nav-contact" href="#contact">
        联系洽谈
        <ArrowRight size={16} strokeWidth={1.8} />
      </a>
    </header>
  );
}

function HeroMotion() {
  return (
    <div className="hero-motion" aria-hidden="true">
      {hero.movingImages.map((image, index) => (
        <div
          className={`motion-frame motion-frame-${index === 0 ? 'main' : 'float'}`}
          key={image}
          style={{ '--delay': `${index * 1.4}s` }}
        >
          <img src={image} alt="" />
        </div>
      ))}
      <div className="hero-social-strip">
        <span>抖音</span>
        <span>微信</span>
        <span>团购</span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home" aria-label="首页">
      <video
        className="hero-video"
        data-testid="hero-video-background"
        poster={hero.poster}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="hero-wash" aria-hidden="true" />
      <SideRays
        className="hero-rays"
        speed={2.8}
        rayColor1="#f1a55d"
        rayColor2="#6fd7d0"
        intensity={1.6}
        spread={1.55}
        origin="top-right"
        tilt={-8}
        saturation={1.25}
        blend={0.62}
        falloff={1.9}
        opacity={0.58}
      />
      <div className="hero-content page-shell">
        <div className="hero-copy">
          <span className="hero-kicker">SHEPAN ISLAND SEAFOOD</span>
          <h1>
            <span className="hero-team-title">八“鲜”过海</span>
            <span className="hero-product-title">把蛇蟠岛海鲜</span>
            <span className="hero-product-title">做成日常礼盒</span>
          </h1>
          <p>
            由{teamName}呈现，面向零售、团购与文旅伴手礼场景，集合小黄鱼酥、鱿鱼条、鱿鱼丝、海苔脆片和农渔礼盒等海岛风味产品。
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#showcase">
              查看产品
              <ArrowRight size={18} strokeWidth={1.8} />
            </a>
            <a className="primary-button secondary-link" href="#intro">
              了解产品信息
              <ArrowRight size={18} strokeWidth={1.8} />
            </a>
          </div>
        </div>
        <HeroMotion />
      </div>
      <div className="hero-bottom-rail page-shell" aria-label="首屏信息概览">
        <div>
          <span>海味矩阵</span>
          <p>小黄鱼酥、鱿鱼条、鱿鱼丝与海苔脆片产品组合呈现。</p>
        </div>
        <div>
          <span>团队主理</span>
          <p>八“鲜”过海团队负责产地故事、产品表达与渠道展示。</p>
        </div>
        <div>
          <span>合作场景</span>
          <p>面向文旅伴手礼、企业团购、零售陈列和线上内容种草。</p>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">
        <span />
        <p>产品介绍</p>
      </div>
    </section>
  );
}

function SectionHeader({ title, label, text, english }) {
  return (
    <div className="section-header">
      <span className="section-english motion-english" aria-hidden="true">
        {english}
      </span>
      <span>{label}</span>
      <h2 className="motion-title">{title}</h2>
      <p className="motion-copy">{text}</p>
    </div>
  );
}

function ProductIntro() {
  return (
    <section className="intro-section section-pad motion-section" id="intro" aria-label="产品介绍">
      <div className="page-shell intro-grid">
        <div className="intro-media motion-image">
          <img src="/products/hero-gift-wide.webp" alt="蛇蟠岛海鲜农渔礼盒产品组合" />
          <div className="intro-note">
            <BadgeCheck size={18} strokeWidth={1.8} />
            <span>适合礼盒、渠道陈列与区域特色货架</span>
          </div>
        </div>
        <div className="intro-copy">
          <SectionHeader
            english="Product Matrix"
            label="产品介绍"
            title="从海岛风味到可陈列的产品矩阵"
            text={`${teamName}将蛇蟠岛海味做成适合日常分享、节庆送礼和渠道陈列的休闲海鲜产品。`}
          />
          <div className="intro-text">
            <p>
              蛇蟠岛海鲜围绕休闲即食和海岛伴手礼两类场景展开，通过袋装、罐装和礼盒组合承接不同消费需求。
            </p>
            <p>
              产品覆盖小黄鱼酥、鱿鱼条、手撕鱿鱼丝、海苔脆片、鱼片和组合礼盒，强调开袋即食、轻负担口感与海岛风味。
            </p>
          </div>
          <div className="fact-list" aria-label="产品信息">
            {introFacts.map((fact) => (
              <div className="fact-row" key={fact.label}>
                <span>{fact.label}</span>
                <strong>{fact.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section className="showcase-section section-pad motion-section" id="showcase" aria-label="产品展示">
      <div className="page-shell">
        <SectionHeader
          english="Seafood Collection"
          label="产品展示"
          title="大图呈现核心海味产品"
          text="从单品包装到礼盒组合，呈现适合零售货架、团购场景和文旅伴手礼的海味产品。"
        />
        <div className="product-grid">
          {productLines.map((product) => (
            <article className="product-card motion-card" key={product.name}>
              <div className="product-image motion-image">
                <img src={product.image} alt={`${product.name}产品照片`} loading="lazy" />
              </div>
              <div className="product-card-body">
                <span>{product.detail}</span>
                <h3>{product.name}</h3>
                <p>{product.profile}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Advantages() {
  const iconColors = [
    'linear-gradient(135deg, #43c9be, #0b747f)',
    'linear-gradient(135deg, #f0a762, #cf6f35)',
    'linear-gradient(135deg, #7bb8ff, #0d6f88)',
    'linear-gradient(135deg, #9bd66e, #16845f)',
  ];
  const glassIconItems = advantages.map((advantage, index) => {
    const AdvantageIcon = advantage.icon;

    return {
      color: iconColors[index % iconColors.length],
      icon: <AdvantageIcon size={28} strokeWidth={1.8} />,
      label: advantage.title,
    };
  });

  return (
    <section className="advantages-section advantages-experience section-pad motion-section" id="advantages" aria-label="产品优势">
      <div className="advantages-lines" aria-hidden="true">
        <FloatingLines
          animationSpeed={0.72}
          bendRadius={8}
          bendStrength={-0.35}
          enabledWaves={['top', 'middle', 'bottom']}
          interactive={false}
          lineCount={[4, 5, 4]}
          lineDistance={[42, 58, 48]}
          linesGradient={['#8de8df', '#6fb7ff', '#f5b66b', '#f7fff8']}
          middleWavePosition={{ x: 4.6, y: -0.1, rotate: 0.18 }}
          mixBlendMode="screen"
          parallax={false}
          topWavePosition={{ x: 8.6, y: 0.58, rotate: -0.42 }}
        />
      </div>
      <div className="page-shell advantage-shell">
        <div className="advantage-header">
          <span className="section-english motion-english" aria-hidden="true">
            Key Advantages
          </span>
          <span>产品优势</span>
          <h2 className="advantage-title motion-title">轻负担海味，日常送礼皆宜</h2>
          <p className="motion-copy">围绕低温烘焙、非油炸、东海海鲜原料和礼盒组合，形成清爽、好入口、有产地记忆的产品优势。</p>
        </div>
        <div className="advantage-orbit motion-card">
          <GlassIcons className="advantage-glass-icons" items={glassIconItems} />
        </div>
        <div className="advantage-grid">
          {advantages.map((advantage, index) => {
            return (
              <article className="advantage-card motion-card" key={advantage.title}>
                <span className="advantage-card-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{advantage.title}</h3>
                <p>{advantage.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact-section motion-section" id="contact" aria-labelledby="contact-title">
      <div className="page-shell contact-grid">
        <div className="contact-copy">
          <span className="section-english motion-english" aria-hidden="true">
            Contact Studio
          </span>
          <span>联系我们</span>
          <h2 className="motion-title" id="contact-title">八“鲜”过海团队期待与渠道同行</h2>
          <p className="motion-copy">
            面向零售渠道、企业团购、文旅伴手礼和节庆礼盒合作，欢迎沟通产品组合、礼盒配置与供货需求。
          </p>
          <a className="primary-button contact-button" href="mailto:hello@example.com">
            发送合作需求
            <ArrowRight size={18} strokeWidth={1.8} />
          </a>
        </div>
        <div className="contact-panel motion-card" aria-label="联系方式">
          {contactItems.map((item) => {
            const ContactIcon = item.icon;
            return (
              <div className="contact-row motion-card" key={item.label}>
                <ContactIcon size={22} strokeWidth={1.7} />
                <div>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              </div>
            );
          })}
          <div className="contact-visual motion-image">
            <img src="/products/product-05.jpg" alt="蛇蟠岛海鲜罐装礼盒" loading="lazy" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function QualityStrip() {
  const items = [
    { icon: Fish, text: '八“鲜”过海团队主理' },
    { icon: Snowflake, text: '低温烘焙锁鲜' },
    { icon: Factory, text: '东海鲜味原料' },
    { icon: Sparkles, text: '礼盒化呈现' },
  ];

  return (
    <section className="quality-strip motion-section" aria-label="产品特点概览">
      <div className="page-shell quality-inner">
        {items.map((item) => {
          const StripIcon = item.icon;
          return (
            <div className="quality-item motion-card" key={item.text}>
              <StripIcon size={20} strokeWidth={1.7} />
              <span>{item.text}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <MotionDirector />
      <main aria-label="蛇蟠岛海鲜产品介绍">
        <Hero />
        <QualityStrip />
        <ProductIntro />
        <Showcase />
        <Advantages />
        <Contact />
      </main>
    </>
  );
}
