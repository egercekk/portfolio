import { useMemo, useState } from 'react';

const profile = {
  name: 'Eylul Gercek',
  email: 'gerceke@mef.edu.tr',
  phone: '+90 530 076 82 62',
  linkedin: 'https://www.linkedin.com/in/eylulgercek',
  city: 'Istanbul, Turkey',
};

const translations = {
  en: {
    lang: 'EN',
    otherLang: 'TR',
    navAbout: 'About',
    navProjects: 'Projects',
    navSkills: 'Skills',
    navContact: 'Contact',
    heroBadge: 'Data & AI Engineer',
    heroTitle: 'Building data-driven systems across finance, technology, insurance, and engineering.',
    heroText:
      'I develop analytical tools, machine learning solutions, and decision-support systems that transform raw data into measurable business value.',
    heroPrimary: 'Explore Projects',
    heroSecondary: 'Contact Me',
    aboutTitle: 'About Me',
    aboutText:
      'I am a data-focused engineer with experience spanning financial analytics, algorithmic trading, reporting automation, and machine learning applications. With a Mechanical Engineering background and a minor in Data Science & Artificial Intelligence, I bring a multidisciplinary mindset to solving real-world business problems.',
    skillsTitle: 'Core Capabilities',
    contactTitle: 'Contact',
    contactText: 'Open to opportunities in data, AI, analytics, finance, insurance, technology, and engineering.',
    objective: 'Objective',
    tech: 'Technologies',
    contribution: 'My Contribution',
    impact: 'Business Impact',
    categories: {
      finance: 'Financial Systems',
      ml: 'Machine Learning Applications',
      engineering: 'Engineering Projects',
    },
    skills: [
      'Python, SQL, Pandas, NumPy',
      'Machine Learning, Predictive Modeling, Data Cleaning',
      'Financial Analytics, Bloomberg Terminal, MetaTrader5',
      'Dashboarding, Automated Reporting, Data Visualization',
      'MATLAB-Simulink, SolidWorks, AutoCAD, Abaqus',
      'Cross-functional problem solving and technical reporting',
    ],
    projects: [
      {
        category: 'finance',
        title: 'Blackwater – Financial Intelligence Platform',
        objective:
          'Create a scalable platform capable of analyzing multi-asset data, structuring financial information, and supporting faster analytical decisions.',
        tech: 'Python, data pipelines, analytics workflows, machine learning-ready architecture, financial data integrations',
        contribution:
          'Designed the core analysis flow, structured the data processing logic, and shaped a modular system for transforming raw market data into usable insights.',
        impact:
          'Strengthened decision support with more organized analysis, faster interpretation of financial information, and a framework adaptable to different business cases.',
      },
      {
        category: 'finance',
        title: 'Machine Learning-Based Trading Decision Support System',
        objective:
          'Develop a predictive decision-support solution for trading by combining market data analysis with machine learning models.',
        tech: 'Python, TensorFlow, Pandas, statistical analysis',
        contribution:
          'Built the modeling workflow, prepared input features, and evaluated prediction outputs for trading-related decisions.',
        impact:
          'Improved the structure of trading evaluations and enabled more data-backed signal interpretation.',
      },
      {
        category: 'finance',
        title: 'Automatic Performance Reporting and Visualization Dashboard',
        objective:
          'Automate repetitive reporting tasks and present financial performance through clearer visual analytics.',
        tech: 'Python, Excel, visualization libraries, reporting automation',
        contribution:
          'Created automated reporting flows and transformed recurring performance outputs into structured dashboard views.',
        impact:
          'Reduced manual reporting effort, improved consistency, and made performance tracking easier for business users.',
      },
      {
        category: 'finance',
        title: 'Arbitrage and Hedge Alignment Analysis',
        objective:
          'Analyze live market data to detect pricing relationships and support arbitrage and hedge-related decision processes.',
        tech: 'Python, live financial data, analytical modeling',
        contribution:
          'Developed the analysis logic for monitoring market discrepancies and interpreting alignment across positions.',
        impact:
          'Helped identify analytical opportunities faster and supported more structured market monitoring.',
      },
      {
        category: 'finance',
        title: 'USD/TRY Currency Option Pricing Tool',
        objective:
          'Build a practical tool for pricing FX options and structuring valuation insights for currency-based products.',
        tech: 'Python, quantitative finance, pricing logic, financial modeling',
        contribution:
          'Implemented valuation logic and converted pricing methodology into a usable analytical tool.',
        impact:
          'Made option pricing more accessible, repeatable, and decision-oriented for analysis workflows.',
      },
      {
        category: 'ml',
        title: 'Customer Loss Prediction in Marketing Analytics',
        objective:
          'Predict potential customer loss and support proactive retention actions using machine learning methods.',
        tech: 'Python, classification models, feature engineering, evaluation metrics',
        contribution:
          'Prepared data, trained classification models, and interpreted model outputs for business use.',
        impact:
          'Enabled earlier identification of customer-risk patterns and supported data-driven retention strategies.',
      },
      {
        category: 'engineering',
        title: 'Arduino-Based Brushless Motor Quadcopter',
        objective:
          'Design and develop a quadcopter system integrating embedded control, hardware components, and engineering design.',
        tech: 'Arduino, embedded systems, hardware integration, control logic',
        contribution:
          'Worked on system integration, control development, and technical implementation of the drone platform.',
        impact:
          'Demonstrated end-to-end engineering capability across electronics, system thinking, and applied prototyping.',
      },
      {
        category: 'engineering',
        title: 'TUBITAK-Supported FTIR Spectrometer Project',
        objective:
          'Contribute to the development of a scientific instrumentation project with research and technical design elements.',
        tech: 'Research methods, technical analysis, engineering design',
        contribution:
          'Supported the project through analysis, technical reporting, and interdisciplinary engineering work.',
        impact:
          'Strengthened research-based engineering experience and contributed to a structured scientific project environment.',
      },
    ],
  },
  tr: {
    lang: 'TR',
    otherLang: 'EN',
    navAbout: 'Hakkımda',
    navProjects: 'Projeler',
    navSkills: 'Yetenekler',
    navContact: 'İletişim',
    heroBadge: 'Veri & AI Mühendisi',
    heroTitle: 'Finans, teknoloji, sigorta ve mühendislik alanlarında veri odaklı sistemler geliştiriyorum.',
    heroText:
      'Ham veriyi ölçülebilir iş değerine dönüştüren analitik araçlar, makine öğrenmesi çözümleri ve karar destek sistemleri geliştiriyorum.',
    heroPrimary: 'Projeleri İncele',
    heroSecondary: 'İletişime Geç',
    aboutTitle: 'Hakkımda',
    aboutText:
      'Finansal analiz, algoritmik trading, raporlama otomasyonu ve makine öğrenmesi uygulamaları alanlarında deneyime sahip, veri odaklı bir mühendisim. Makine Mühendisliği altyapım ve Veri Bilimi & Yapay Zeka yan dalım sayesinde gerçek iş problemlerine çok disiplinli bir bakış açısıyla çözüm üretiyorum.',
    skillsTitle: 'Temel Yetkinlikler',
    contactTitle: 'İletişim',
    contactText: 'Veri, yapay zeka, analitik, finans, sigorta, teknoloji ve mühendislik alanlarındaki fırsatlara açığım.',
    objective: 'Amaç',
    tech: 'Kullanılan Teknolojiler',
    contribution: 'Katkım',
    impact: 'İş Etkisi',
    categories: {
      finance: 'Finansal Sistemler',
      ml: 'Makine Öğrenmesi Uygulamaları',
      engineering: 'Mühendislik Projeleri',
    },
    skills: [
      'Python, SQL, Pandas, NumPy',
      'Makine öğrenmesi, tahminleme, veri temizleme',
      'Finansal analiz, Bloomberg Terminal, MetaTrader5',
      'Dashboard geliştirme, otomatik raporlama, veri görselleştirme',
      'MATLAB-Simulink, SolidWorks, AutoCAD, Abaqus',
      'Çapraz fonksiyonel problem çözme ve teknik raporlama',
    ],
    projects: [
      {
        category: 'finance',
        title: 'Blackwater – Finansal Zeka Platformu',
        objective:
          'Çoklu varlık verilerini analiz eden, finansal bilgiyi yapılandıran ve daha hızlı analitik kararları destekleyen ölçeklenebilir bir platform oluşturmak.',
        tech: 'Python, veri pipeline yapıları, analiz akışları, makine öğrenmesine uygun mimari, finansal veri entegrasyonları',
        contribution:
          'Temel analiz akışını tasarladım, veri işleme mantığını yapılandırdım ve ham piyasa verisini kullanılabilir içgörüye dönüştüren modüler bir sistem yaklaşımı kurdum.',
        impact:
          'Daha düzenli analiz, daha hızlı yorumlama ve farklı iş senaryolarına uyarlanabilir bir yapı ile karar destek sürecini güçlendirdi.',
      },
      {
        category: 'finance',
        title: 'Makine Öğrenmesi Tabanlı Trading Karar Destek Sistemi',
        objective:
          'Piyasa verisi analizi ile makine öğrenmesini birleştirerek trading kararlarını destekleyen tahminleyici bir sistem geliştirmek.',
        tech: 'Python, TensorFlow, Pandas, istatistiksel analiz',
        contribution:
          'Modelleme akışını kurdum, giriş feature setlerini hazırladım ve tahmin çıktılarının karar süreçlerinde kullanılmasını sağladım.',
        impact:
          'Trading değerlendirmelerini daha sistematik hale getirdi ve sinyallerin daha veri temelli yorumlanmasını destekledi.',
      },
      {
        category: 'finance',
        title: 'Otomatik Performans Raporlama ve Görselleştirme Dashboardu',
        objective:
          'Tekrarlayan raporlama süreçlerini otomatikleştirmek ve finansal performansı daha anlaşılır görsel analizlerle sunmak.',
        tech: 'Python, Excel, görselleştirme kütüphaneleri, raporlama otomasyonu',
        contribution:
          'Otomatik raporlama akışları oluşturdum ve düzenli performans çıktılarını dashboard yapısına dönüştürdüm.',
        impact:
          'Manuel raporlama yükünü azalttı, tutarlılığı artırdı ve performans takibini iş kullanıcıları için kolaylaştırdı.',
      },
      {
        category: 'finance',
        title: 'Arbitraj ve Hedge Uyum Analizi',
        objective:
          'Canlı piyasa verisi üzerinde fiyat ilişkilerini inceleyerek arbitraj ve hedge karar süreçlerini desteklemek.',
        tech: 'Python, canlı finansal veri, analitik modelleme',
        contribution:
          'Piyasa uyumsuzluklarını izleyen ve pozisyonlar arası ilişkileri yorumlayan analiz mantığını geliştirdim.',
        impact:
          'Analitik fırsatların daha hızlı fark edilmesine ve piyasanın daha sistematik izlenmesine destek oldu.',
      },
      {
        category: 'finance',
        title: 'USD/TRY Opsiyon Fiyatlama Aracı',
        objective:
          'Döviz opsiyonlarını fiyatlayan ve kur bazlı ürünlere yönelik değerleme içgörüsü sunan pratik bir araç geliştirmek.',
        tech: 'Python, kantitatif finans, fiyatlama mantığı, finansal modelleme',
        contribution:
          'Değerleme mantığını kurdum ve fiyatlama metodolojisini kullanılabilir bir analiz aracına dönüştürdüm.',
        impact:
          'Opsiyon fiyatlamayı daha erişilebilir, tekrarlanabilir ve karar odaklı hale getirdi.',
      },
      {
        category: 'ml',
        title: 'Pazarlama Analitiğinde Müşteri Kaybı Tahmini',
        objective:
          'Potansiyel müşteri kaybını tahmin ederek önleyici aksiyonları desteklemek.',
        tech: 'Python, sınıflandırma modelleri, feature engineering, performans metrikleri',
        contribution:
          'Veriyi hazırladım, sınıflandırma modellerini eğittim ve çıktıların iş kullanımına uygun şekilde yorumlanmasını sağladım.',
        impact:
          'Müşteri risk örüntülerinin daha erken fark edilmesini sağladı ve veri odaklı müşteri tutma stratejilerini destekledi.',
      },
      {
        category: 'engineering',
        title: 'Arduino Tabanlı Fırçasız Motor Quadcopter',
        objective:
          'Gömülü kontrol, donanım bileşenleri ve mühendislik tasarımını birleştiren bir quadcopter sistemi geliştirmek.',
        tech: 'Arduino, gömülü sistemler, donanım entegrasyonu, kontrol mantığı',
        contribution:
          'Sistem entegrasyonu, kontrol geliştirme ve drone platformunun teknik uygulama aşamalarında görev aldım.',
        impact:
          'Elektronik, sistem düşüncesi ve uygulamalı prototipleme alanlarında uçtan uca mühendislik yetkinliğini gösterdi.',
      },
      {
        category: 'engineering',
        title: 'TÜBİTAK Destekli FTIR Spektrometre Projesi',
        objective:
          'Araştırma ve teknik tasarım bileşenleri içeren bilimsel cihaz geliştirme projesine katkı sağlamak.',
        tech: 'Araştırma yöntemleri, teknik analiz, mühendislik tasarımı',
        contribution:
          'Analiz, teknik raporlama ve disiplinler arası mühendislik desteği ile projeye katkı sağladım.',
        impact:
          'Araştırma temelli mühendislik deneyimini güçlendirdi ve yapılandırılmış bilimsel proje ortamında katkı sunmamı sağladı.',
      },
    ],
  },
};

function ProjectCard({ project, t }) {
  return (
    <article className="card project-card">
      <h3>{project.title}</h3>
      <div className="project-meta">
        <p><span>{t.objective}:</span> {project.objective}</p>
        <p><span>{t.tech}:</span> {project.tech}</p>
        <p><span>{t.contribution}:</span> {project.contribution}</p>
        <p><span>{t.impact}:</span> {project.impact}</p>
      </div>
    </article>
  );
}

export default function App() {
  const [lang, setLang] = useState('en');
  const t = useMemo(() => translations[lang], [lang]);

  return (
    <div>
      <header className="topbar">
        <div className="brand">{profile.name}</div>
        <nav>
          <a href="#about">{t.navAbout}</a>
          <a href="#projects">{t.navProjects}</a>
          <a href="#skills">{t.navSkills}</a>
          <a href="#contact">{t.navContact}</a>
          <button className="lang-switch" onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}>
            {t.otherLang}
          </button>
        </nav>
      </header>

      <main className="container">
        <section className="hero card">
          <div className="badge">{t.heroBadge}</div>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">{t.heroPrimary}</a>
            <a className="btn secondary" href="#contact">{t.heroSecondary}</a>
          </div>
        </section>

        <section id="about" className="section">
          <h2>{t.aboutTitle}</h2>
          <div className="card">
            <p>{t.aboutText}</p>
          </div>
        </section>

        <section id="projects" className="section">
          <h2>{t.navProjects}</h2>
          {Object.entries(t.categories).map(([key, label]) => (
            <div key={key} className="category-block">
              <h3 className="category-title">{label}</h3>
              <div className="project-grid">
                {t.projects
                  .filter((project) => project.category === key)
                  .map((project) => (
                    <ProjectCard key={project.title} project={project} t={t} />
                  ))}
              </div>
            </div>
          ))}
        </section>

        <section id="skills" className="section">
          <h2>{t.skillsTitle}</h2>
          <div className="skills-grid">
            {t.skills.map((skill) => (
              <div key={skill} className="card skill-card">{skill}</div>
            ))}
          </div>
        </section>

        <section id="contact" className="section">
          <h2>{t.contactTitle}</h2>
          <div className="card contact-card">
            <p>{t.contactText}</p>
            <div className="contact-list">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <span>{profile.city}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
