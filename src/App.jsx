import { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Eye, 
  Heart, 
  Activity, 
  Phone, 
  MapPin, 
  Mail, 
  Star, 
  Menu, 
  X, 
  ChevronRight, 
  Send, 
  CheckCircle2, 
  Quote, 
  Clock, 
  Compass, 
  ShieldCheck 
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // Track active scroll section for header updates
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'testimonials', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setSubmitting(true);
    // Simulate premium loader transition
    setTimeout(() => {
      setSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1200);
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      id: 'tarot',
      title: 'Tarot Card Readings',
      shortDesc: 'Unveil unseen pathways in relationships, career trajectories, and personal growth.',
      longDesc: 'Our premium Tarot session serves as a luminous mirror to your sub-conscious patterns. Using sacred layouts, Miss Rose deciphers historical blockages, current energetic influences, and potential future timelines. Perfect for individuals seeking precise directions at critical career crossroads, relational transitions, or moments of internal doubt.',
      icon: Eye,
      imgUrl: 'https://static.wixstatic.com/media/039160_790c5209461047958f54e575844882ae~mv2.jpg',
      badge: 'Destiny & Insight'
    },
    {
      id: 'palmistry',
      title: 'Expert Palmistry',
      shortDesc: 'Discover the blueprint of your natural talents, longevity, and life goals.',
      longDesc: 'Your palms are an intricate map of your inner constitution. Miss Rose translates major lines (Heart, Head, Life, and Destiny) along with planetary mounts to reveal natural tendencies, dormant gifts, relationship patterns, and vitality indices. Acquire profound self-knowledge through one of humanity’s oldest divination techniques.',
      icon: Sparkles,
      imgUrl: 'https://static.wixstatic.com/media/039160_e7a7583a18f541bcb120162c29d0c4b3~mv2.jpg',
      badge: 'Sacred Lines'
    },
    {
      id: 'love',
      title: 'Love & Partnerships',
      shortDesc: 'Heal relational patterns, clear blockages, and invite true soulmate alignment.',
      longDesc: 'Specializing in highly sensitive relationship dynamics, this consultation focuses on removing generational barriers, emotional friction, and communication static between partners. Whether you are navigating compatibility questions, overcoming a deep separation, or seeking to manifest your soul alignment, receive compassionate spiritual mentoring.',
      icon: Heart,
      imgUrl: 'https://static.wixstatic.com/media/039160_7d576416215649edacf2bd49baad3456~mv2.jpeg',
      badge: 'Emotional Healing'
    },
    {
      id: 'chakra',
      title: 'Chakra Balancing',
      shortDesc: 'Realign your vital energy centers to restore deep physical and spiritual harmony.',
      longDesc: 'Release dense energies and anxiety through targeted spiritual clearing. Miss Rose identifies stagnant blockages within your seven major chakra layers, realigning your flow with divine spiritual guidance. Leave your session feeling incredibly light, mentally grounded, and vibing at a higher frequency.',
      icon: Activity,
      imgUrl: 'https://static.wixstatic.com/media/039160_d32f8aa2306a443a80373ac96a6dc9de~mv2.webp',
      badge: 'Aura Restoration'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah W.',
      text: "Miss Rose provided clarity during one of the most challenging transitions of my life. Her tarot reading was highly accurate, deeply compassionate, and truly eye-opening. I felt an immediate weight lift off my shoulders.",
      rating: 5,
      avatarInit: 'SW'
    },
    {
      name: 'Michael P.',
      text: "I was highly skeptical about palm reading initially, but Miss Rose accurately detailed key aspects of my career milestones and life direction that no one else knew. Her light-filled studio space is incredibly peaceful.",
      rating: 5,
      avatarUrl: 'https://static.wixstatic.com/media/039160_a89eae3cd2be4c4fab7f5252b65b0862~mv2.jpeg'
    },
    {
      name: 'Emily R.',
      text: "The love and relationship consultation was a phenomenal turning point for me and my partner. She helped us identify hidden blocks and gave us practical, spiritual guidance. Highly recommended!",
      rating: 5,
      avatarUrl: 'https://static.wixstatic.com/media/039160_10a10111b6e341499cf563a849589fd9~mv2.jpeg'
    },
    {
      name: 'David M.',
      text: "The chakra balancing session left me feeling more aligned and physically vibrant than I have felt in years. Miss Rose is a exceptionally gifted and genuine spiritual healer. A true sanctuary in Connecticut.",
      rating: 5,
      avatarInit: 'DM'
    }
  ];

  return (
    <>
      {/* Translucent Sticky Header */}
      <header className="navbar-header">
        <div className="navbar-container">
          <div className="logo-container" onClick={() => scrollToSection('home')}>
            <div className="logo-icon-box">
              <Sparkles size={18} className="badge-icon" />
            </div>
            <span className="logo-text">
              MISS ROSE <span>PSYCHIC</span>
            </span>
          </div>

          <nav className="nav-links">
            <button 
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={() => scrollToSection('home')}
            >
              Home
            </button>
            <button 
              className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
              onClick={() => scrollToSection('about')}
            >
              About
            </button>
            <button 
              className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}
              onClick={() => scrollToSection('services')}
            >
              Services
            </button>
            <button 
              className={`nav-link ${activeSection === 'testimonials' ? 'active' : ''}`}
              onClick={() => scrollToSection('testimonials')}
            >
              Testimonials
            </button>
            <button 
              className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </button>
            
            <a href="tel:+12038089408" className="btn-gold" style={{ padding: '8px 20px', marginLeft: '12px' }}>
              <Phone size={14} /> Call Now
            </a>
          </nav>

          <button 
            className="mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="mobile-dropdown">
            <button className="nav-link" onClick={() => scrollToSection('home')}>Home</button>
            <button className="nav-link" onClick={() => scrollToSection('about')}>About</button>
            <button className="nav-link" onClick={() => scrollToSection('services')}>Services</button>
            <button className="nav-link" onClick={() => scrollToSection('testimonials')}>Testimonials</button>
            <button className="nav-link" onClick={() => scrollToSection('contact')}>Contact</button>
            <a href="tel:+12038089408" className="btn-gold" style={{ alignSelf: 'flex-start', marginTop: '8px' }}>
              <Phone size={14} /> Call: (203) 808-9408
            </a>
          </div>
        )}
      </header>

      {/* Luminous Editorial Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-glow-1"></div>
        <div className="hero-glow-2"></div>
        <div className="hero-orbit-1"></div>

        <div className="hero-container container">
          <div className="hero-content">
            <div className="badge-container">
              <Sparkles size={14} className="badge-icon" />
              <span className="badge-text">Premier Spiritual Sanctuary</span>
            </div>
            
            <h1 className="hero-title">
              Find Clarity, Purpose & <span>Deep Alignment</span>
            </h1>
            
            <p className="hero-subtitle">
              Welcome to New Haven's premium spiritual wellness boutique. Under the professional guidance of Miss Rose, discover accurate Tarot insights, traditional Palmistry charts, and deep energy restoration designed to align your career, love life, and personal growth.
            </p>
            
            <div className="hero-ctas">
              <button onClick={() => scrollToSection('services')} className="btn-gold">
                Explore Services <ChevronRight size={16} />
              </button>
              <button onClick={() => scrollToSection('contact')} className="btn-secondary">
                Book Consultation
              </button>
            </div>
          </div>

          <div className="hero-visual-column">
            <div className="hero-image-wrapper">
              <div className="hero-image"></div>
              <div className="hero-image-border"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container about-grid">
          <div className="about-image-column">
            <div className="about-image-wrapper">
              <img 
                src="https://static.wixstatic.com/media/039160_c4ba5ba3ed6a4e59b7c66d1181f20c58~mv2.png" 
                alt="Miss Rose Tarot Cards" 
                className="about-image"
              />
              <div className="about-image-overlay"></div>
              <div className="about-image-border"></div>
              <div className="about-image-caption">
                <span className="caption-title">Miss Rose</span>
                <span className="caption-subtitle">Trusted Advisor in CT</span>
              </div>
            </div>
          </div>

          <div className="about-content-column">
            <div className="section-tag-box">
              <span className="section-tag-text">MEET MISS ROSE</span>
            </div>
            
            <h2 className="section-title">Two Decades of Dedicated Spiritual Guidance</h2>
            
            <p className="about-paragraph">
              For over twenty years, Miss Rose has hosted a professional spiritual advisory in New Haven, Connecticut. She serves as a compassionate mentor to seekers navigating pivotal life changes, relationship challenges, and career decisions.
            </p>
            
            <p className="about-paragraph">
              Combining intuitive sensitivity with generational wisdom, her readings are grounded, accurate, and deeply healing. Instead of simple fortune-telling, Miss Rose provides actionable insights to restore flow, unlock abundance, and realign your energy centers.
            </p>

            <div className="about-specs-grid">
              <div className="about-spec-item">
                <Clock size={18} className="about-spec-icon" />
                <span className="about-spec-text">20+ Years Practice</span>
              </div>
              <div className="about-spec-item">
                <Compass size={18} className="about-spec-icon" />
                <span className="about-spec-text">Compassionate Mentoring</span>
              </div>
              <div className="about-spec-item">
                <ShieldCheck size={18} className="about-spec-icon" />
                <span className="about-spec-text">100% Confidentiality</span>
              </div>
              <div className="about-spec-item">
                <Star size={18} className="about-spec-icon" />
                <span className="about-spec-text">Highly Rated Reviews</span>
              </div>
            </div>

            <button onClick={() => scrollToSection('contact')} className="btn-gold">
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* Pathways Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag-box">
              <span className="section-tag-text">PATHWAY CHANNELS</span>
            </div>
            <h2 className="section-title">Custom Consultations</h2>
            <p style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
              Each session is custom-tailored to address your individual vibrations, clearing blockages and highlighting future opportunities. Click any service to explore session details.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => {
              const IconComp = service.icon;
              return (
                <div 
                  key={service.id} 
                  className="service-card"
                  onClick={() => setSelectedService(service)}
                >
                  <div>
                    <div 
                      className="service-card-img" 
                      style={{ backgroundImage: `url(${service.imgUrl})` }}
                      role="img"
                      aria-label={service.title}
                    ></div>
                    
                    <div className="service-top">
                      <div className="service-icon-box">
                        <IconComp size={20} />
                      </div>
                      <span className="service-expand-text">Click to view details</span>
                    </div>
                    
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.shortDesc}</p>
                  </div>
                  
                  <span className="service-cta">
                    Learn More <ChevronRight size={14} />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pathways Detail Modal Drawer */}
      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div 
              className="modal-cover-image" 
              style={{ backgroundImage: `url(${selectedService.imgUrl})` }}
            >
              <button 
                className="modal-close-btn" 
                onClick={() => setSelectedService(null)}
                aria-label="Close details"
              >
                <X size={18} />
              </button>
            </div>
            
            <div className="modal-body">
              <div className="modal-title-row">
                <div className="modal-icon-box">
                  {(() => {
                    const Icon = selectedService.icon;
                    return <Icon size={22} />;
                  })()}
                </div>
                <h3 className="modal-title">{selectedService.title}</h3>
              </div>
              
              <div className="badge-container" style={{ margin: '0 0 20px', padding: '4px 12px' }}>
                <span className="badge-text" style={{ fontSize: '0.6rem' }}>{selectedService.badge}</span>
              </div>
              
              <p className="modal-desc">{selectedService.longDesc}</p>
              
              <div className="modal-actions">
                <button 
                  onClick={() => {
                    setSelectedService(null);
                    scrollToSection('contact');
                  }} 
                  className="btn-gold"
                >
                  Book Session
                </button>
                <button 
                  onClick={() => setSelectedService(null)} 
                  className="btn-secondary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stars Testimonial Masonry */}
      <section id="testimonials" className="reviews-section">
        <div className="reviews-glow-1"></div>
        <div className="reviews-glow-2"></div>
        
        <div className="container">
          <div className="section-header">
            <div className="section-tag-box">
              <span className="section-tag-text">REVIEWS & TESTIMONIALS</span>
            </div>
            <h2 className="section-title">Client Transformations</h2>
            <p style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
              Hear the honest stories of healing, clarity, and empowerment from individuals who have visited Miss Rose Psychic.
            </p>
          </div>

          <div className="reviews-grid">
            {testimonials.map((t, idx) => (
              <div key={idx} className="review-card">
                <div>
                  <div className="review-top">
                    <div className="review-stars">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={14} fill="var(--accent-gold)" color="var(--accent-gold)" />
                      ))}
                    </div>
                    <Quote size={24} className="review-quote-icon" />
                  </div>
                  <p className="review-text">"{t.text}"</p>
                </div>
                
                <div className="review-author-row">
                  <div className="review-avatar">
                    {t.avatarUrl ? (
                      <img src={t.avatarUrl} alt={t.name} className="review-avatar-img" />
                    ) : (
                      t.avatarInit
                    )}
                  </div>
                  <span className="review-author-name">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alabaster Contact Form & Light Connecticut Map */}
      <section id="contact" className="contact-section">
        <div className="container contact-grid">
          
          <div className="contact-info-column">
            <div className="section-tag-box" style={{ alignSelf: 'flex-start' }}>
              <span className="section-tag-text">GET IN TOUCH</span>
            </div>
            
            <h2 className="section-title" style={{ textAlign: 'left', margin: 0 }}>
              Schedule Your Guided Journey
            </h2>
            
            <p style={{ color: 'var(--text-secondary)', fontWeight: 300, fontSize: '0.95rem' }}>
              If you have urgent questions, seek love readings, or require chakra energy cleansing, please submit the form or reach out directly by calling Miss Rose. Walk-ins are welcome by appointment.
            </p>

            <div className="contact-info-card">
              <a href="tel:+12038089408" className="contact-info-item">
                <div className="contact-info-icon-box">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="contact-info-title">Immediate Direct Call</span>
                  <span className="contact-info-value">(203) 808-9408</span>
                </div>
              </a>

              <a href="mailto:missrosepsychic@gmail.com" className="contact-info-item">
                <div className="contact-info-icon-box">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="contact-info-title">Email Inquiries</span>
                  <span className="contact-info-value">missrosepsychic@gmail.com</span>
                </div>
              </a>

              <div className="contact-info-item" style={{ cursor: 'default' }}>
                <div className="contact-info-icon-box">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="contact-info-title">New Haven Office Address</span>
                  <span className="contact-info-value">New Haven, CT 06511</span>
                </div>
              </div>
            </div>

            {/* Custom Light Connecticut Map Vector */}
            <div className="contact-map-card">
              <div className="map-view">
                <div className="map-grid-overlay"></div>
                <div className="map-river"></div>
                <div className="map-glow"></div>
                
                <div className="map-pin-container">
                  <div className="map-pin">
                    <MapPin size={18} fill="#ffffff" />
                  </div>
                  <div className="map-bubble">
                    <span className="map-bubble-title">Miss Rose Psychic</span>
                    <span className="map-bubble-addr">New Haven, Connecticut</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-column">
            <div className="glass-panel" style={{ padding: '36px', height: '100%' }}>
              {isSubmitted ? (
                <div className="submitted-container">
                  <div className="submitted-icon-box">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="submitted-title">Message Received</h3>
                  <p className="submitted-desc">
                    Thank you for reaching out to Miss Rose. She will review your alignment request and contact you shortly. For immediate response, please click the Call button.
                  </p>
                  <a href="tel:+12038089408" className="btn-gold" style={{ marginTop: '12px' }}>
                    <Phone size={14} /> Call: (203) 808-9408
                  </a>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <h3 className="form-title">Consultation Request</h3>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">Your Name *</label>
                      <input 
                        className="form-input" 
                        type="text" 
                        id="name" 
                        name="name" 
                        value={formData.name}
                        onChange={handleInputChange}
                        required 
                        placeholder="e.g., Katherine Bell"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label" htmlFor="phone">Phone Number *</label>
                      <input 
                        className="form-input" 
                        type="tel" 
                        id="phone" 
                        name="phone" 
                        value={formData.phone}
                        onChange={handleInputChange}
                        required 
                        placeholder="e.g., (203) 555-0199"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address</label>
                    <input 
                      className="form-input" 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g., katherine@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="message">Spiritual Focus or Message</label>
                    <textarea 
                      className="form-textarea" 
                      rows="4" 
                      id="message" 
                      name="message" 
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Share what pathways or relationships you would like to explore with Miss Rose..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="btn-gold" 
                    style={{ alignSelf: 'flex-start', marginTop: '12px' }}
                    disabled={submitting}
                  >
                    {submitting ? 'Connecting...' : <>Send Request <Send size={14} /></>}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Boutique Dark Theme Contrast Footer */}
      <footer className="footer-section">
        <div className="container footer-grid">
          
          <div className="footer-brand-column">
            <div className="logo-container" style={{ cursor: 'default' }}>
              <div className="logo-icon-box" style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.2)' }}>
                <Sparkles size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />
              </div>
              <span className="logo-text">
                MISS ROSE <span>PSYCHIC</span>
              </span>
            </div>
            
            <p className="footer-brand-text">
              New Haven Connecticut's trusted spiritual advisor. Empowering individuals globally with precise spiritual direction, energetic realignments, palm services, and relationship consulting since 2005.
            </p>
          </div>

          <div className="footer-links-column">
            <h4 className="footer-column-title">Pathways</h4>
            <ul className="footer-links-list">
              <li><button onClick={() => scrollToSection('home')} className="footer-link-btn">Home</button></li>
              <li><button onClick={() => scrollToSection('about')} className="footer-link-btn">About</button></li>
              <li><button onClick={() => scrollToSection('services')} className="footer-link-btn">Services</button></li>
              <li><button onClick={() => scrollToSection('testimonials')} className="footer-link-btn">Testimonials</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="footer-link-btn">Contact</button></li>
            </ul>
          </div>

          <div className="footer-links-column">
            <h4 className="footer-column-title">Direct Reach</h4>
            <ul className="footer-links-list">
              <li>
                <a href="tel:+12038089408" className="footer-link">
                  Call: (203) 808-9408
                </a>
              </li>
              <li>
                <span className="footer-link" style={{ cursor: 'default', textTransform: 'none' }}>
                  New Haven, Connecticut, USA
                </span>
              </li>
              <li>
                <a href="mailto:missrosepsychic@gmail.com" className="footer-link" style={{ textTransform: 'none' }}>
                  missrosepsychic@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="container footer-copyright-row">
          <span className="footer-copyright-text">
            &copy; {new Date().getFullYear()} Miss Rose Psychic. All rights reserved.
          </span>
          <span className="footer-credits">
            Designed by <a href="https://bluetelecast.com" target="_blank" rel="noopener noreferrer">BlueTelecast</a>
          </span>
        </div>
      </footer>
    </>
  );
}

export default App;
