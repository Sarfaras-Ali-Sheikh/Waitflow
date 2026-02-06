import React, { useState, useEffect } from 'react';
import { CheckCircle2, Users, Target, Rocket } from 'lucide-react';
import { OrbitingCircles } from "@/registry/magicui/orbiting-circles";
const Icons = {
  notion: () => (
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.017 4.313l55.333 -4.087c6.797 -0.583 8.543 -0.19 12.817 2.917l17.663 12.443c2.913 2.14 3.883 2.723 3.883 5.053v68.243c0 4.277 -1.553 6.807 -6.99 7.193L24.467 99.967c-4.08 0.193 -6.023 -0.39 -8.16 -3.113L3.3 79.94c-2.333 -3.113 -3.3 -5.443 -3.3 -8.167V11.113c0 -3.497 1.553 -6.413 6.017 -6.8z" fill="#ffffff" />
      <path d="M61.35 0.227l-55.333 4.087C1.553 4.7 0 7.617 0 11.113v60.66c0 2.723 0.967 5.053 3.3 8.167l13.007 16.913c2.137 2.723 4.08 3.307 8.16 3.113l64.257 -3.89c5.433 -0.387 6.99 -2.917 6.99 -7.193V20.64c0 -2.21 -0.873 -2.847 -3.443 -4.733L74.167 3.143c-4.273 -3.107 -6.02 -3.5 -12.817 -2.917zM25.92 19.523c-5.247 0.353 -6.437 0.433 -9.417 -1.99L8.927 11.507c-0.77 -0.78 -0.383 -1.753 1.557 -1.947l53.193 -3.887c4.467 -0.39 6.793 1.167 8.54 2.527l9.123 6.61c0.39 0.197 1.36 1.36 0.193 1.36l-54.933 3.307 -0.68 0.047zM19.803 88.3V30.367c0 -2.53 0.777 -3.697 3.103 -3.893L86 22.78c2.14 -0.193 3.107 1.167 3.107 3.693v57.547c0 2.53 -0.39 4.67 -3.883 4.863l-60.377 3.5c-3.493 0.193 -5.043 -0.97 -5.043 -4.083zm59.6 -54.827c0.387 1.75 0 3.5 -1.75 3.7l-2.91 0.577v42.773c-2.527 1.36 -4.853 2.137 -6.797 2.137 -3.107 0 -3.883 -0.973 -6.21 -3.887l-19.03 -29.94v28.967l6.02 1.363s0 3.5 -4.857 3.5l-13.39 0.777c-0.39 -0.78 0 -2.723 1.357 -3.11l3.497 -0.97v-38.3L30.48 40.667c-0.39 -1.75 0.58 -4.277 3.3 -4.473l14.367 -0.967 19.8 30.327v-26.83l-5.047 -0.58c-0.39 -2.143 1.163 -3.7 3.103 -3.89l13.4 -0.78z" fill="#000000" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  ),
  openai: () => (
    <svg width="100%" height="100%" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="white">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  ),
  googleDrive: () => (
    <svg width="100%" height="100%" viewBox="0 0 87.3 78" xmlns="http://www.w3.org/2000/svg">
      <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da" />
      <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47" />
      <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335" />
      <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d" />
      <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc" />
      <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00" />
    </svg>
  ),
  whatsapp: () => (
    <svg width="100%" height="100%" viewBox="0 0 175.216 175.552" xmlns="http://www.w3.org/2000/svg">
      <path d="m12.966 161.238 10.439-38.114a73.42 73.42 0 0 1-9.821-36.772c.017-40.556 33.021-73.55 73.578-73.55 19.681.01 38.154 7.669 52.047 21.572s21.537 32.383 21.53 52.037c-.018 40.553-33.027 73.553-73.578 73.553h-.032c-12.313-.005-24.412-3.094-35.159-8.954z" fill="#25D366" />
      <path d="M68.772 55.603c-1.378-3.061-2.828-3.123-4.137-3.176l-3.524-.043c-1.226 0-3.218.46-4.902 2.3s-6.435 6.287-6.435 15.332 6.588 17.785 7.506 19.013 12.718 20.381 31.405 27.75c15.529 6.124 18.689 4.906 22.061 4.6s10.877-4.447 12.408-8.74 1.532-7.971 1.073-8.74-1.685-1.226-3.525-2.146-10.877-5.367-12.562-5.981-2.91-.919-4.137.921-4.746 5.979-5.819 7.206-2.144 1.381-3.984.462-7.76-2.861-14.784-9.124c-5.465-4.873-9.154-10.891-10.228-12.73s-.114-2.835.808-3.751c.825-.824 1.838-2.147 2.759-3.22s1.224-1.84 1.836-3.065.307-2.301-.153-3.22-4.032-10.011-5.666-13.647" fill="#ffffff" />
    </svg>
  ),
  instagram: () => (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.8 }}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  )
};

const BackgroundEffects = () => {
  const [meteors, setMeteors] = useState([]);
  const [planets, setPlanets] = useState([]);

  useEffect(() => {
    // Generate Meteors
    const newMeteors = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + '%',
      top: Math.random() * 50 + '%',
      delay: Math.random() * 5 + 's',
      duration: Math.random() * 2 + 1 + 's'
    }));
    setMeteors(newMeteors);

    // Generate Faded Planets
    const newPlanets = Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + '%',
      top: Math.random() * 100 + '%',
      size: Math.random() * 60 + 20 + 'px',
      delay: Math.random() * 10 + 's'
    }));
    setPlanets(newPlanets);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Black Hole / Sun with spinning light */}
      <div className="black-hole-container">
        <div className="black-hole-ring"></div>
        <div className="black-hole-ring" style={{ animationDuration: '15s', opacity: 0.5, width: '120%', height: '120%' }}></div>
      </div>

      {/* Meteors */}
      {meteors.map(m => (
        <div
          key={m.id}
          className="meteor"
          style={{
            left: m.left,
            top: m.top,
            animation: `fall ${m.duration} linear infinite`,
            animationDelay: m.delay
          }}
        />
      ))}

      {/* Planets */}
      {planets.map(p => (
        <div
          key={p.id}
          className="planet"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animation: `float 20s ease-in-out infinite alternate`,
            animationDelay: p.delay
          }}
        />
      ))}

      <style>{`
        @keyframes fall {
          0% { transform: translate(0, 0) rotate(215deg); opacity: 0; }
          10% { opacity: 1; }
          70% { opacity: 1; }
          100% { transform: translate(-500px, 500px) rotate(215deg); opacity: 0; }
        }
        @keyframes float {
          from { transform: translate(0, 0); }
          to { transform: translate(20px, 20px); }
        }
      `}</style>
    </div>
  );
};

export function OrbitingCirclesDemo() {
  return (
    <div className="relative flex h-[600px] w-full flex-col items-center justify-center overflow-hidden" style={{ marginTop: '-100px' }}>
      <OrbitingCircles iconSize={60} radius={160}>
        <Icons.whatsapp />
        <Icons.notion />
        <Icons.googleDrive />
        <Icons.instagram />
      </OrbitingCircles>
      <OrbitingCircles iconSize={40} radius={260} reverse speed={1.5}>
        <Icons.whatsapp />
        <Icons.notion />
        <Icons.googleDrive />
        <Icons.instagram />
        <Icons.openai />
      </OrbitingCircles>
    </div>
  );
}


function App() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen relative">
      <BackgroundEffects />

      {/* Hero Section */}
      <section className="text-center relative" style={{ paddingBottom: '0', zIndex: 1 }}>
        <div className="container">
          <header style={{ marginBottom: '60px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.02em', color: '#fff' }}>Waitflow</h2>
          </header>

          <h1 style={{ fontSize: 'clamp(3rem, 10vw, 5.5rem)', marginBottom: '32px', color: 'white' }}>
            Launch smarter. <br />
            Collect users <span style={{ opacity: 0.6 }}>before you launch.</span>
          </h1>

          <p className="text-secondary" style={{ fontSize: '1.5rem', maxWidth: '700px', margin: '0 auto 60px', fontWeight: 400 }}>
            A simple waitlist tool for early-stage products to validate ideas and build early traction.
          </p>

          <a href="#signup" className="btn btn-primary">
            👉 Join the waitlist
          </a>
        </div>
      </section>

      {/* Orbiting Circles Animation Section - Wider & Bigger */}
      <section style={{ paddingTop: '0', paddingBottom: '0', overflow: 'visible', zIndex: 0 }}>
        <OrbitingCirclesDemo />
      </section>


      {/* Why Founders Use Waitflow */}
      <section style={{ position: 'relative', zIndex: 1 }}>
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: '80px', fontSize: '3rem', color: 'white' }}>Why founders use Waitflow</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px'
          }}>
            <div className="feature-card glass">
              <Users size={40} className="text-white" style={{ marginBottom: '24px' }} />
              <h3 style={{ marginBottom: '16px', fontSize: '1.5rem', color: 'white' }}>Collect early users</h3>
              <p className="text-secondary">Start building your community and email list from day one, even without a finished product.</p>
            </div>

            <div className="feature-card glass">
              <Target size={40} className="text-white" style={{ marginBottom: '24px' }} />
              <h3 style={{ marginBottom: '16px', fontSize: '1.5rem', color: 'white' }}>Validate demand</h3>
              <p className="text-secondary">Measure interest levels for your idea and pivot if necessary before investing heavily in development.</p>
            </div>

            <div className="feature-card glass">
              <Rocket size={40} className="text-white" style={{ marginBottom: '24px' }} />
              <h3 style={{ marginBottom: '16px', fontSize: '1.5rem', color: 'white' }}>Launch with confidence</h3>
              <p className="text-secondary">When you're ready to flip the switch, you'll have a warm audience waiting to try your product.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Signup Section */}
      <section id="signup" className="text-center relative" style={{ zIndex: 1 }}>
        <div className="container ceramic-black" style={{ padding: '80px 40px', borderRadius: '32px' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '24px', color: 'white' }}>Be the first to know.</h2>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="input-group" style={{ marginBottom: '32px' }}>
              <input
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">Join waitlist</button>
            </form>
          ) : (
            <div className="glass" style={{ padding: '24px 40px', display: 'inline-block', marginBottom: '32px' }}>
              <p style={{ color: '#4ade80', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.25rem' }}>
                <CheckCircle2 size={24} /> Thanks for joining! We'll be in touch soon.
              </p>
            </div>
          )}

          <p className="text-muted">
            “This is a demo waitlist page built for portfolio purposes.”
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '100px 0 40px', borderTop: '1px solid var(--color-border)', zIndex: 1 }}>
        <div className="container text-center">
          <div style={{ height: '1px', backgroundColor: 'var(--color-border)', width: '60px', margin: '0 auto 40px' }}></div>
          <p className="text-secondary" style={{ fontSize: '1rem' }}>
            Built as a demo by Sarfaras
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
