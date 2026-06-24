// FILE: src/pages/Landing.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiCheck, FiStar, FiShield, FiDollarSign, FiMessageSquare, FiBriefcase, FiTrendingUp, FiSearch, FiUpload, FiUsers, FiMonitor, FiChevronDown, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { findMatches } from '../services/aiMatch';
import { INDIAN_CITIES, DESIGN_STYLES, PROJECT_TYPES } from '../utils/constants';
import { formatCurrency, formatCompactNumber } from '../utils/formatters';
import useIntersection from '../hooks/useIntersection';
import ScrollReveal from '../components/animations/ScrollReveal';

// Counter animation hook
const useCountUp = (end, duration = 2000, trigger = true) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, trigger]);
  return count;
};

const Landing = () => {
  const heroRef = useIntersection();
  const statsRef = useIntersection();
  const featuresRef = useIntersection();
  const howItWorksRef = useIntersection();
  const testimonialsRef = useIntersection();

  const [matchCriteria, setMatchCriteria] = useState({ budget: '', city: '', propertyType: '', style: '' });
  const [matches, setMatches] = useState([]);
  const [showMatches, setShowMatches] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const testimonialTimer = useRef(null);

  const stats = [
    { value: 10000, label: 'Professionals', suffix: '+', display: '10,000+' },
    { value: 50000, label: 'Projects Completed', suffix: '+', display: '50,000+' },
    { value: 100, label: 'Value Delivered', prefix: '₹', suffix: ' Cr+', display: '₹100 Cr+' },
    { value: 95, label: 'Client Satisfaction', suffix: '%', display: '95%' },
  ];

  const s1 = useCountUp(10000, 2000, statsRef.hasIntersected);
  const s2 = useCountUp(50000, 2000, statsRef.hasIntersected);
  const s3 = useCountUp(100, 2000, statsRef.hasIntersected);
  const s4 = useCountUp(95, 2000, statsRef.hasIntersected);
  const countValues = [s1, s2, s3, s4];

  const features = [
    { icon: FiShield, title: 'Direct Connections', description: 'No brokers. No delays. Pure collaboration.' },
    { icon: FiCheck, title: 'Verified Professionals', description: 'Every listing is credential-checked.' },
    { icon: FiDollarSign, title: 'Transparent Pricing', description: 'See rates upfront. No surprises.' },
    { icon: FiMessageSquare, title: 'Secure Messaging', description: 'End-to-end encrypted project threads.' },
    { icon: FiBriefcase, title: 'Portfolio Showcase', description: 'Judge the work before you hire.' },
    { icon: FiTrendingUp, title: 'Live Project Tracking', description: 'Milestones, updates, sign-offs — all in one place.' },
  ];

  const steps = [
    { icon: FiUpload, title: 'Post Your Requirement', description: 'Describe your project, set budget, upload reference images.' },
    { icon: FiMonitor, title: 'AI-Matched Professionals', description: 'Our algorithm finds the best-fit designers for your needs.' },
    { icon: FiSearch, title: 'Review Portfolios', description: 'Browse past work, read reviews, compare rates.' },
    { icon: FiMessageSquare, title: 'Chat & Hire Directly', description: 'Connect directly, discuss your vision, and hire.' },
    { icon: FiTrendingUp, title: 'Track Your Project', description: 'Follow milestones, approve deliverables, and share feedback.' },
  ];

  const testimonials = [
    { name: 'Rajesh Kapoor', city: 'Mumbai', role: 'Homeowner', avatar: 'https://ui-avatars.com/api/?name=Rajesh+Kapoor&background=2F80ED&color=fff', rating: 5, quote: 'Found an amazing architect within 48 hours. The whole experience was seamless — from first message to final handover.' },
    { name: 'Dr. Sunita Verma', city: 'Delhi', role: 'Clinic Owner', avatar: 'https://ui-avatars.com/api/?name=Sunita+Verma&background=6FCF97&color=fff', rating: 5, quote: 'ArchConnect helped me find a designer who understood medical spaces. The clinic redesign boosted patient satisfaction by 40%.' },
    { name: 'Arjun Mehta', city: 'Bangalore', role: 'Startup Founder', avatar: 'https://ui-avatars.com/api/?name=Arjun+Mehta&background=56CCF2&color=fff', rating: 4, quote: 'Our office design went from concept to reality in 3 months. The AI matching was spot-on. Highly recommend for commercial projects.' },
    { name: 'Priya Nair', city: 'Kochi', role: 'Villa Owner', avatar: 'https://ui-avatars.com/api/?name=Priya+Nair&background=F59E0B&color=fff', rating: 5, quote: 'The architect understood our Kerala-modern fusion vision perfectly. Every room tells a story. Worth every rupee.' },
    { name: 'Vikram Singh', city: 'Jaipur', role: 'Real Estate Developer', avatar: 'https://ui-avatars.com/api/?name=Vikram+Singh&background=EF4444&color=fff', rating: 5, quote: 'We\'ve used ArchConnect for 12 projects now. The quality of professionals here is consistently excellent.' },
    { name: 'Meera Desai', city: 'Pune', role: 'Interior Enthusiast', avatar: 'https://ui-avatars.com/api/?name=Meera+Desai&background=2F80ED&color=fff', rating: 4, quote: 'Turned my small 1BHK into a space that feels twice its size. The designer was creative, budget-friendly, and punctual.' },
  ];

  const faqs = [
    { q: 'How do I know a professional is verified?', a: 'All verified professionals undergo a three-step verification: license/credential check, portfolio review, and experience validation. Look for the blue verified badge on profiles.' },
    { q: 'Can I post a project for free?', a: 'Yes! Posting projects is completely free for clients. You\'ll receive applications from matched professionals within 24 hours.' },
    { q: 'What happens if I\'m not satisfied?', a: 'We have a satisfaction guarantee. If work doesn\'t meet agreed-upon milestones, our resolution team mediates. You can also leave honest reviews to help future clients.' },
    { q: 'How does the AI matching work?', a: 'Our algorithm scores professionals based on location, budget fit, style match, experience, ratings, and availability. You get the top 5 matches ranked by compatibility score.' },
    { q: 'Is my payment secure?', a: 'Payments are processed through industry-standard secure gateways. We support milestone-based payments so funds are released only upon your approval.' },
    { q: 'Can professionals set their own rates?', a: 'Absolutely. Professionals have full control over their pricing — whether per sqft, per project, or hourly. All rates are displayed transparently on their profiles.' },
    { q: 'How long does it take to find a professional?', a: 'Most clients receive their first match within minutes. On average, clients shortlist and begin conversations within 24-48 hours of posting a project.' },
    { q: 'Do you operate pan-India?', a: 'Yes! We have verified professionals in 50+ cities across India, from metros to tier-2 cities. Our network is growing every day.' },
    { q: 'Can I hire a firm instead of an individual?', a: 'Yes, ArchConnect lists both individual professionals and design firms. Firms have team profiles, multi-member portfolios, and enterprise capabilities.' },
    { q: 'What if I need changes after the project is done?', a: 'Most professionals offer post-completion support. Discuss revision policies upfront during the hiring conversation. Many offer 30-60 day support windows.' },
  ];

  // Auto-scroll testimonials
  useEffect(() => {
    testimonialTimer.current = setInterval(() => {
      setTestimonialIdx(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(testimonialTimer.current);
  }, []);

  const pauseTestimonials = () => clearInterval(testimonialTimer.current);
  const resumeTestimonials = () => {
    testimonialTimer.current = setInterval(() => {
      setTestimonialIdx(prev => (prev + 1) % testimonials.length);
    }, 5000);
  };

  const handleFindMatch = () => {
    const results = findMatches({
      budget: matchCriteria.budget ? parseInt(matchCriteria.budget) : null,
      city: matchCriteria.city,
      propertyType: matchCriteria.propertyType,
      style: matchCriteria.style,
    });
    setMatches(results.slice(0, 3));
    setShowMatches(true);
  };

  return (
    <div className="bg-surface">
      {/* ═══════ HERO ═══════ */}
      <section ref={heroRef.targetRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-surface via-white to-primary/5">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #2F80ED 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={heroRef.hasIntersected ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
            <motion.h1 className="text-5xl md:text-6xl font-display font-bold text-text-base mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              Your Dream Space, Built by the{' '}<span className="text-gradient">Right Mind</span>
            </motion.h1>
            <motion.p className="text-xl text-text-muted mb-8 max-w-3xl mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              Skip the middlemen. Find, hire, and collaborate with verified architects and interior designers — directly.
            </motion.p>
            <motion.div className="flex flex-col sm:flex-row gap-4 justify-center mb-16" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
              <Link to="/discover" className="btn-primary inline-flex items-center justify-center gap-2 text-lg px-8 py-4">Find Designers <FiArrowRight /></Link>
              <Link to="/signup" className="btn-outline text-lg px-8 py-4">Join as Professional</Link>
            </motion.div>
          </motion.div>

          {/* Animated Stats */}
          <motion.div ref={statsRef.targetRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12" initial={{ opacity: 0 }} animate={statsRef.hasIntersected ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
            {stats.map((stat, i) => (
              <motion.div key={i} initial={{ scale: 0.5, opacity: 0 }} animate={statsRef.hasIntersected ? { scale: 1, opacity: 1 } : {}} transition={{ delay: 0.5 + i * 0.1 }} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">
                  {stat.prefix || ''}{countValues[i].toLocaleString('en-IN')}{stat.suffix || ''}
                </div>
                <div className="text-text-muted font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════ FEATURES ═══════ */}
      <section ref={featuresRef.targetRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wide">Why ArchConnect</span>
            <h2 className="text-4xl font-display font-bold text-text-base mt-2">Built for Direct Collaboration</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={featuresRef.hasIntersected ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1 }} className="card-hover p-8 text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-semibold text-text-base mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-text-muted">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <section ref={howItWorksRef.targetRef} className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wide">How It Works</span>
            <h2 className="text-4xl font-display font-bold text-text-base mt-2">From Vision to Reality in 5 Steps</h2>
          </div>

          {/* Desktop Stepper */}
          <div className="hidden md:block">
            <div className="flex items-start justify-between relative mb-12">
              {/* Connector Line */}
              <div className="absolute top-8 left-0 right-0 h-0.5 bg-border">
                <motion.div className="h-full bg-primary" initial={{ width: '0%' }} animate={howItWorksRef.hasIntersected ? { width: `${(activeStep / (steps.length - 1)) * 100}%` } : {}} transition={{ duration: 0.5 }} />
              </div>

              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={howItWorksRef.hasIntersected ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.15 }}
                  className="flex flex-col items-center text-center relative z-10 w-1/5 cursor-pointer"
                  onMouseEnter={() => setActiveStep(i)}
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${
                    i <= activeStep ? 'bg-primary text-white shadow-hover' : 'bg-white text-text-muted border-2 border-border'
                  }`}>
                    <step.icon size={24} />
                  </div>
                  <span className={`text-xs font-bold mb-1 ${i <= activeStep ? 'text-primary' : 'text-text-light'}`}>Step {i + 1}</span>
                  <h4 className="text-sm font-semibold text-text-base mb-1">{step.title}</h4>
                  <p className="text-xs text-text-muted max-w-[160px]">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile Stepper */}
          <div className="md:hidden space-y-6">
            {steps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0">
                      <step.icon size={20} />
                    </div>
                    {i < steps.length - 1 && <div className="w-0.5 h-12 bg-primary/20 mt-2" />}
                  </div>
                  <div className="pt-2">
                    <span className="text-xs font-bold text-primary">Step {i + 1}</span>
                    <h4 className="font-semibold text-text-base">{step.title}</h4>
                    <p className="text-sm text-text-muted">{step.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ AI MATCH ENGINE ═══════ */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-text-base mb-4">AI-Powered Professional Matching</h2>
            <p className="text-text-muted">Answer a few questions and let our AI find your perfect match</p>
          </div>
          <div className="card-base p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-text-base mb-2">Budget Range</label>
                <input type="number" placeholder="e.g., 5000000" className="input-base" value={matchCriteria.budget} onChange={(e) => setMatchCriteria({ ...matchCriteria, budget: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-base mb-2">City</label>
                <select className="input-base" value={matchCriteria.city} onChange={(e) => setMatchCriteria({ ...matchCriteria, city: e.target.value })}>
                  <option value="">Select City</option>
                  {INDIAN_CITIES.slice(0, 20).map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-base mb-2">Property Type</label>
                <select className="input-base" value={matchCriteria.propertyType} onChange={(e) => setMatchCriteria({ ...matchCriteria, propertyType: e.target.value })}>
                  <option value="">Select Type</option>
                  {Object.values(PROJECT_TYPES).map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-base mb-2">Style Preference</label>
                <select className="input-base" value={matchCriteria.style} onChange={(e) => setMatchCriteria({ ...matchCriteria, style: e.target.value })}>
                  <option value="">Select Style</option>
                  {Object.values(DESIGN_STYLES).map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <button onClick={handleFindMatch} className="btn-primary w-full text-lg py-4">Find My Match ✨</button>

            {showMatches && matches.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-text-base">Your Top Matches</h3>
                  <span className="badge badge-primary text-xs">Powered by ArchConnect AI ✨</span>
                </div>
                {matches.map((pro, idx) => (
                  <motion.div key={pro.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.15 }}>
                    <Link to={`/profile/${pro.id}`} className="flex items-center gap-4 p-4 bg-surface rounded-lg hover:shadow-hover transition-all">
                      <img src={pro.avatar} alt={pro.name} className="w-14 h-14 rounded-full" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-text-base flex items-center gap-2">
                          {pro.name}
                          {pro.isVerified && <span className="bg-primary text-white rounded-full p-0.5"><FiCheck size={10} /></span>}
                        </h4>
                        <p className="text-sm text-text-muted">{pro.city} • {pro.yearsExperience} yrs exp • {pro.projectsCompleted} projects</p>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex items-center text-sm"><FiStar className="text-warning mr-1" size={13} style={{ fill: 'currentColor' }} /><span className="text-text-muted">{pro.rating}</span></div>
                          <span className="text-primary font-semibold text-sm">Match: {pro.matchScore}%</span>
                        </div>
                      </div>
                      <FiArrowRight className="text-primary flex-shrink-0" />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section ref={testimonialsRef.targetRef} className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wide">Testimonials</span>
            <h2 className="text-4xl font-display font-bold text-text-base mt-2">What Our Users Say</h2>
          </div>

          <div className="relative" onMouseEnter={pauseTestimonials} onMouseLeave={resumeTestimonials}>
            <div className="overflow-hidden">
              <motion.div className="flex" animate={{ x: `-${testimonialIdx * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }}>
                {testimonials.map((t, i) => (
                  <div key={i} className="w-full flex-shrink-0 px-4">
                    <div className="max-w-2xl mx-auto text-center">
                      <div className="text-6xl text-primary/20 font-display mb-4">"</div>
                      <p className="text-xl text-text-base leading-relaxed mb-8 italic">"{t.quote}"</p>
                      <div className="flex items-center justify-center gap-4">
                        <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full" />
                        <div className="text-left">
                          <h4 className="font-semibold text-text-base">{t.name}</h4>
                          <p className="text-sm text-text-muted">{t.role} • {t.city}</p>
                          <div className="flex gap-0.5 mt-1">
                            {Array.from({ length: t.rating }, (_, j) => (
                              <FiStar key={j} size={14} className="text-warning" style={{ fill: 'currentColor' }} />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Nav Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setTestimonialIdx(i)} className={`w-3 h-3 rounded-full transition-all ${i === testimonialIdx ? 'bg-primary w-8' : 'bg-border hover:bg-text-light'}`} />
              ))}
            </div>

            {/* Arrows */}
            <button onClick={() => setTestimonialIdx((testimonialIdx - 1 + testimonials.length) % testimonials.length)} className="absolute left-0 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow-card text-text-muted hover:text-primary transition-colors hidden md:block">
              <FiChevronLeft size={20} />
            </button>
            <button onClick={() => setTestimonialIdx((testimonialIdx + 1) % testimonials.length)} className="absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow-card text-text-muted hover:text-primary transition-colors hidden md:block">
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════ FAQ ═══════ */}
      <section className="py-20 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wide">FAQ</span>
            <h2 className="text-4xl font-display font-bold text-text-base mt-2">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 0.03}>
                <div className="bg-white rounded-lg shadow-card overflow-hidden">
                  <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left hover:bg-surface/50 transition-colors">
                    <span className="font-semibold text-text-base pr-4">{faq.q}</span>
                    <motion.div animate={{ rotate: expandedFaq === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <FiChevronDown className="text-primary flex-shrink-0" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {expandedFaq === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                        <div className="px-5 pb-5 text-text-muted leading-relaxed">{faq.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA BANNER ═══════ */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Ready to start your project?</h2>
          <p className="text-lg mb-8 opacity-90">Join thousands of satisfied clients who found their perfect designer</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projects/post" className="bg-white text-primary px-8 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-all">Post a Project</Link>
            <Link to="/discover" className="border-2 border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-primary transition-all">Browse Professionals</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
