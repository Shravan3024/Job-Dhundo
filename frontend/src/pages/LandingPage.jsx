import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function LandingPage() {
  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden transition-colors duration-300">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 z-50 flex justify-between items-center w-full px-4 lg:px-8 py-3 bg-surface/70 backdrop-blur-md border-b border-outline-variant transition-colors duration-300">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-headline-md text-headline-md font-bold text-primary">Job Dhundo</Link>
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <Link to="/" className="font-body-md text-body-md text-primary font-bold border-b-2 border-primary">Home</Link>
          <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Solutions</a>
          <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Enterprise</a>
          <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Pricing</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="hidden md:flex px-4 py-2 font-label-md text-label-md text-on-surface hover:bg-surface-container-highest rounded-lg transition-all">Sign In</Link>
          <Link to="/register" className="px-6 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-label-md text-label-md shadow-md hover:shadow-lg active:scale-95 transition-all">Get Started</Link>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative pt-16 pb-16 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              className="flex-1 space-y-6 z-10"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-label-md font-label-md border border-secondary-container shadow-sm">
                <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>spark</span>
                Next-Gen Career Automation
              </motion.div>
              <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl font-display-lg text-on-surface leading-tight font-bold">
                Your Autonomous <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">AI Career Agent.</span>
              </motion.h1>
              <motion.p variants={fadeIn} className="text-lg text-on-surface-variant max-w-xl">
                Automate your job search from discovery to offer. Resume analysis, job matching, and interview coaching in one platform.
              </motion.p>
              <motion.div variants={fadeIn} className="flex flex-wrap gap-4 pt-4">
                <Link to="/register" className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-headline-sm text-headline-sm shadow-xl hover:shadow-2xl active:scale-95 transition-all inline-block">
                  Hire Your Agent
                </Link>
                <button className="px-8 py-3 bg-surface border border-outline-variant text-on-surface rounded-lg font-headline-sm text-headline-sm hover:bg-surface-container-low transition-all shadow-sm">
                  Watch Demo
                </button>
              </motion.div>
              <motion.div variants={fadeIn} className="flex items-center gap-2 pt-4 text-on-surface-variant">
                <div className="flex -space-x-2">
                  <img className="w-10 h-10 rounded-full border-2 border-surface object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida/AP1WRLsWS8tp6Q805RVRGX2UYqlCEvg2d2JKC699DV1btI60YYuyJA6Q3hdFDanpaePeBFrL6VoilDOyrnAoS94YV2KM_5cXzS5n0niSWu7J47CgfXyiN5Tf_GuZKB6HnR597J-VMA0ttDg6oDrlHXKHwP9U3uMUiN5ZoqcFKLoYEVz-g5avlUfEEMi_ztCHnv7ttEll3TgdDAefq7SajNYo9TdHDETmzDms3E3E-sRH2Fhn92iWB1iLXYFEzlgO" alt="User 1"/>
                  <img className="w-10 h-10 rounded-full border-2 border-surface object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida/AP1WRLt337LGU-UdDdrj6a0YW6DTb9xiNJdm9WBK34Ku9gfTb4tlSvkL92JHvitK7iG2e9GiYFt9Lxz2AtmPoRhLkTCLtM3jU1XQ0qxDV7aMMtXTEF86ctvOBjy93wsqLLrx37RnGGmRIs_QIJ0nlQFV6FGVjfGeYzRhRNcwThzKnQmL-tNFxvoQPNw_3HYIbPCFfCL-tepdQI3BDZuQ1S_wl9AzlvnoAi0HZn96cOS_BcK2r6AAMHv04df-s6Q" alt="User 2"/>
                  <img className="w-10 h-10 rounded-full border-2 border-surface object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida/AP1WRLuhXLZeDU43IJBppmaE08gUYZg-PYzxxIJpvHWUAr3-vVAlhDVLnYvt6N3_UWqj3qoWKSgj7-xwm8m1ErpDfUouDzPqgsAE8ETgkBF0cW2sV-acVb1QqR82bAHTmpFcFOruaEI9iw4HB0bXTwvsLQtYunN0DPbiJlMYDfCwS0Uoj2xWJ5l5fATWbl-I_MnBm_o7leMo6Sl-i6_KMilwoGBR-EQLYpO3Q6NyWgAawuGcHXAU-oMtyHONJG4" alt="User 3"/>
                </div>
                <p className="text-sm font-body-sm"><span className="font-bold">4,000+</span> professionals placed this month</p>
              </motion.div>
            </motion.div>

            {/* Hero Image / Agent Visualization */}
            <motion.div 
              className="flex-1 relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative z-10 bg-surface/40 backdrop-blur-xl rounded-2xl shadow-2xl p-4 border border-outline-variant">
                <img className="w-full rounded-xl shadow-inner object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLu9PIyDE4we8UljFvEqqaxB01k_D_pflfMfSf9cwJEoFU82jwyh66WglFfxMlaau5-OqgJTS3L1fKk9s2Pre-FjsGWs0FxWCYpgm3tyf5qOs-qIHGBN7jrfy5zRGhV6Wi5Y3Fv13gR9Nw0QqS44aPIcHdK8gbVfk_PNFusCuLoY3Pv_WW0EEKzULqz9CcxrHYibjL9zfzB_xleUuVVyfg-5wu2Z4jUMnQ_lbFMQ4Kj-VlMb31ldDWl43lQ" alt="Dashboard Preview"/>
              </div>
              
              {/* Floating elements */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-8 -right-8 bg-surface/80 backdrop-blur-md p-4 rounded-xl shadow-lg border border-outline-variant z-20 flex items-center gap-4"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface font-bold">Job Match Found</p>
                  <p className="text-sm text-on-surface-variant">Senior Product Designer (98%)</p>
                </div>
              </motion.div>
              
              {/* Decorative background glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-primary/5 rounded-full blur-3xl -z-10"></div>
            </motion.div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-20 px-6 bg-surface-container-low transition-colors duration-300">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="text-center mb-16 space-y-2"
            >
              <h2 className="text-xl font-bold text-primary tracking-widest uppercase">Intelligent Automation</h2>
              <p className="text-3xl md:text-5xl font-bold text-on-surface max-w-2xl mx-auto">Everything you need to land your next big role.</p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Feature 1: Big */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="col-span-1 md:col-span-8 bg-surface p-8 rounded-2xl shadow-sm border border-outline-variant hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="flex flex-col md:flex-row gap-8 h-full">
                  <div className="flex-1 space-y-4">
                    <div className="w-12 h-12 bg-primary-container rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-primary-container">psychology</span>
                    </div>
                    <h3 className="text-xl font-bold text-on-surface">Resume Studio & Optimization</h3>
                    <p className="text-on-surface-variant leading-relaxed">Our AI doesn't just scan; it transforms. It analyzes job descriptions and reconstructs your profile to pass high-stakes recruiter ATS filters with surgical precision.</p>
                    <ul className="space-y-2 pt-2">
                      <li className="flex items-center gap-2 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[18px]">done</span> Dynamic Keyword Injection</li>
                      <li className="flex items-center gap-2 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[18px]">done</span> Quantitative Achievement Highlighting</li>
                    </ul>
                  </div>
                  <div className="flex-1 bg-surface-container rounded-xl overflow-hidden min-h-[200px] border border-outline-variant/50">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLtQR1aRqTj5JM-11M3tkF5kaxnGEFINYwkw5BbHsPhK6zGW5clatZFTLkV9uH05Gt77dOQ364dN3rPUC-ckD5bHD6bPCaZNETvK3QXetK_v72hVIeAyG4PK2b_tTljaDV6ZTqWOdi_R4lciTypcBBEvNl3UYmnJqg6L3lTXqyZNyiXjWcAXdPpXPotUWMmM1TFCUGaVL99gzDyEpJP3W77U0n6MAyTMCoZGRaQTFXsqy2d-1oSwT59MVRQ" alt="Resume AI Studio" />
                  </div>
                </div>
              </motion.div>
              
              {/* Feature 2: Small */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="col-span-1 md:col-span-4 bg-surface p-8 rounded-2xl shadow-sm border border-outline-variant flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-secondary-container rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-container">query_stats</span>
                  </div>
                  <h3 className="text-xl font-bold text-on-surface">Market Analysis</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Real-time salary benchmarking and skill gap analysis to ensure you're always negotiating from a position of power.</p>
                </div>
                <div className="pt-6 border-t border-outline-variant mt-6">
                  <Link to="/skills" className="flex justify-between items-center group">
                    <span className="text-sm font-bold text-primary">Try Now</span>
                    <span className="material-symbols-outlined text-primary transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </Link>
                </div>
              </motion.div>

              {/* Feature 3: Small */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="col-span-1 md:col-span-4 bg-surface p-8 rounded-2xl shadow-sm border border-outline-variant flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-tertiary-container rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-tertiary-container">assignment_turned_in</span>
                  </div>
                  <h3 className="text-xl font-bold text-on-surface">Auto-Applier</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Let your AI agent handle the tedious forms. It fills applications and sends custom cover letters while you sleep.</p>
                </div>
                <div className="pt-6 border-t border-outline-variant mt-6">
                  <Link to="/cover-letter" className="flex justify-between items-center group">
                    <span className="text-sm font-bold text-primary">Learn More</span>
                    <span className="material-symbols-outlined text-primary transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </Link>
                </div>
              </motion.div>

              {/* Feature 4: Big */}
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="col-span-1 md:col-span-8 bg-inverse-surface text-inverse-on-surface p-8 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-center"
              >
                <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center h-full">
                  <div className="flex-1 space-y-4">
                    <div className="inline-block px-3 py-1 bg-primary/20 text-primary-fixed rounded-full text-xs font-bold tracking-widest">LIVE COACHING</div>
                    <h3 className="text-3xl font-bold text-inverse-on-surface">AI Interview Coach</h3>
                    <p className="text-inverse-on-surface/80 leading-relaxed">Practice with our conversational AI that mimics real interviewers from top tech firms. Get instant feedback on your tone, content, and delivery.</p>
                    <Link to="/interview" className="inline-block mt-2 px-6 py-3 bg-primary text-white rounded-lg text-sm font-bold shadow-md active:scale-95 transition-all">Start Mock Interview</Link>
                  </div>
                  <div className="flex-1 w-full">
                    <div className="bg-white/5 rounded-xl p-6 border border-white/10 backdrop-blur-sm">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-[12px] font-bold text-white">JD</div>
                        <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: "0%" }}
                            whileInView={{ width: "75%" }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-primary"
                          ></motion.div>
                        </div>
                      </div>
                      <p className="font-mono text-sm text-white/90">"Tell me about a time you handled conflict in a cross-functional team..."</p>
                    </div>
                  </div>
                </div>
                {/* Background glow effect */}
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] -z-0"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Product Overview / AI Agent Demo Screenshots */}
        <section className="py-20 px-6 bg-background transition-colors duration-300">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img className="w-full rounded-2xl shadow-xl border border-outline-variant" src="https://lh3.googleusercontent.com/aida/AP1WRLuFZru_AT6cQJLFPZROuC5fPldjOV50ZxMuRLZ53gXCP_o2vgITbKgqoDuki9w76wy-OnUbYNp_TGKZ3mUhkWcZ-zOPQMzy9tCK9OTepIa29t1wiZgPfy6Iclo4xnFKv7gVeTv48xBlcMWi8X8honAatTiXys4Ba55lrJWcn-YtZ9NRPCvMTV5p4GaPvZZo6HVgDLHleLcADskb_ecAstuAVri8cRO0lLTvXYp08UMaoDoziUnoAt2_6RI" alt="Professionals working"/>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-on-surface">Designed for Professionals, <br/><span className="text-primary">Approved by Recruiters.</span></h2>
                <p className="text-lg text-on-surface-variant leading-relaxed">
                  Job Dhundo bridges the gap between candidates and hiring managers. Our platform ensures your applications are high-signal, relevant, and perfectly formatted for the modern hiring stack.
                </p>
                <div className="space-y-2">
                  <div className="flex items-start gap-4 p-4 hover:bg-surface-container rounded-xl transition-all cursor-pointer">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <span className="material-symbols-outlined text-primary">verified_user</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-on-surface">Recruiter-Verified Templates</h4>
                      <p className="text-sm text-on-surface-variant mt-1">Layouts designed by top HR leads to ensure maximum readability and impact.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 hover:bg-surface-container rounded-xl transition-all cursor-pointer">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <span className="material-symbols-outlined text-primary">hub</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-on-surface">End-to-End Pipeline</h4>
                      <p className="text-sm text-on-surface-variant mt-1">From the first search to the final contract signature, we manage every touchpoint.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          <div className="max-w-4xl mx-auto text-center space-y-8 text-on-primary relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold">Stop searching. <br/>Start landing.</h2>
            <p className="text-xl text-primary-fixed/90 max-w-2xl mx-auto leading-relaxed">
              Join thousands of professionals who have secured their dream roles at companies like Google, Meta, and Stripe using Job Dhundo's autonomous agent.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Link to="/register" className="px-8 py-4 bg-white text-primary rounded-lg text-lg font-bold shadow-xl hover:bg-surface-container-lowest active:scale-95 transition-all">Get Started for Free</Link>
              <button className="px-8 py-4 border border-white/30 text-white rounded-lg text-lg font-bold hover:bg-white/10 transition-all">Schedule a Demo</button>
            </div>
            <p className="text-sm text-primary-fixed/70 uppercase tracking-widest pt-4 font-bold">No Credit Card Required • 14-Day Free Trial</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-high py-12 px-6 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-12 pb-12 border-b border-outline-variant">
            <div className="max-w-xs space-y-4">
              <span className="text-2xl font-bold text-primary">Job Dhundo</span>
              <p className="text-sm text-on-surface-variant leading-relaxed">The world's first autonomous career agent powered by advanced transformer models and human career expertise.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div className="space-y-4">
                <h5 className="font-bold text-on-surface tracking-wide uppercase text-sm">Platform</h5>
                <ul className="space-y-3 text-sm text-on-surface-variant">
                  <li><Link to="/jobs" className="hover:text-primary transition-colors">Job Search</Link></li>
                  <li><Link to="/resume" className="hover:text-primary transition-colors">Resume Studio</Link></li>
                  <li><Link to="/interview" className="hover:text-primary transition-colors">Interview Coach</Link></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="font-bold text-on-surface tracking-wide uppercase text-sm">Company</h5>
                <ul className="space-y-3 text-sm text-on-surface-variant">
                  <li><a className="hover:text-primary transition-colors cursor-pointer">About Us</a></li>
                  <li><a className="hover:text-primary transition-colors cursor-pointer">Careers</a></li>
                  <li><a className="hover:text-primary transition-colors cursor-pointer">Privacy</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="font-bold text-on-surface tracking-wide uppercase text-sm">Support</h5>
                <ul className="space-y-3 text-sm text-on-surface-variant">
                  <li><a className="hover:text-primary transition-colors cursor-pointer">Help Center</a></li>
                  <li><a className="hover:text-primary transition-colors cursor-pointer">Contact</a></li>
                  <li><a className="hover:text-primary transition-colors cursor-pointer">Community</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-4 text-sm text-on-surface-variant">
            <p>© 2024 Job Dhundo AI. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">language</span>
              <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">share</span>
              <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">mail</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
