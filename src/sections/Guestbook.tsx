import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionContainer } from '../components/SectionContainer';
import { MuseumCard } from '../components/MuseumCard';
import { SITE_CONTENT } from '../constants';
import { motionVariants } from '../motionVariants';
import { ExternalLink, X, Send } from 'lucide-react';
import { Magnetic } from '../components/Magnetic';
import { ScrambleText } from '../components/ScrambleText';

export const Guestbook = () => {
  const { guestbook } = SITE_CONTENT;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestbook.web3FormsKey || guestbook.web3FormsKey === "YOUR_WEB3FORMS_KEY_HERE") {
      alert("Please get your free Access Key from web3forms.com and add it to constants.ts to enable emails.");
      return;
    }

    setStatus("submitting");
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: guestbook.web3FormsKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.status === 200) {
        setStatus("success");
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <SectionContainer id="section-9" index={9} centered className="w-full py-8 mb-24">
      <motion.h2 variants={motionVariants.fadeIn} className="section-label">
        <ScrambleText text={guestbook.label} />
      </motion.h2>

      <div className="max-w-[800px] w-full mt-4">
        <MuseumCard hoverScale={false} className="p-10 md:p-16 text-center">
          <motion.p variants={motionVariants.slideUpDelay1} className="heading text-2xl md:text-3xl mb-8 leading-relaxed">
            {guestbook.invitation}
          </motion.p>
          
          <motion.div variants={motionVariants.slideUpDelay2} className="flex justify-center gap-6 mb-12 flex-wrap">
            {guestbook.contacts.map((contact, i) => (
              <Magnetic key={i}>
                <a href={contact.href} target="_blank" rel="noreferrer" className="link flex items-center gap-2 group p-2">
                  <span className="font-sans text-sm tracking-wide">{contact.label}</span>
                </a>
              </Magnetic>
            ))}
          </motion.div>

          <motion.div variants={motionVariants.slideUpDelay3} className="pt-8 border-t border-[var(--border-subtle)]">
            <Magnetic>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="button bg-[var(--bg-main)] flex items-center gap-2 mx-auto"
              >
                Sign the Digital Guestbook <ExternalLink size={14} />
              </button>
            </Magnetic>
          </motion.div>
        </MuseumCard>
      </div>

      {/* Guestbook Form Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-[500px] bg-[var(--bg-main)] rounded-2xl shadow-2xl p-8 z-10 border border-[var(--border-subtle)]"
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                <X size={20} />
              </button>

              <h3 className="heading text-2xl mb-2">Leave a Note</h3>
              <p className="body text-[14px] mb-8">{guestbook.promptField}</p>

              {status === "success" ? (
                <div className="p-6 bg-[var(--accent-soft)] border border-[var(--accent-primary)] rounded-xl text-center">
                  <p className="body font-medium text-[var(--accent-primary)]">{guestbook.successMsg}</p>
                  <button onClick={() => setIsModalOpen(false)} className="mx-auto mt-4 px-6 py-2 bg-[var(--accent-primary)] text-white text-[12px] uppercase tracking-wider rounded">Close</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-sans tracking-widest text-[var(--text-secondary)] uppercase">Name</label>
                    <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded-lg px-4 py-3 text-[14px] focus:outline-none focus:border-[var(--accent-primary)] transition-colors" />
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-sans tracking-widest text-[var(--text-secondary)] uppercase">Email</label>
                    <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded-lg px-4 py-3 text-[14px] focus:outline-none focus:border-[var(--accent-primary)] transition-colors" />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-sans tracking-widest text-[var(--text-secondary)] uppercase">Message</label>
                    <textarea required rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded-lg px-4 py-3 text-[14px] focus:outline-none focus:border-[var(--accent-primary)] transition-colors resize-none" />
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === "submitting"}
                    className="button button-fill w-full justify-center mt-4 gap-2 disabled:opacity-50"
                  >
                    {status === "submitting" ? "Sending..." : "Send Note"} <Send size={14} />
                  </button>
                  
                  {status === "error" && (
                    <p className="text-red-500 text-sm text-center mt-2">Something went wrong. Please try again.</p>
                  )}
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </SectionContainer>
  );
};
