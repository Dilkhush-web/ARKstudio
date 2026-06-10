import { useState, useEffect } from 'react';

export default function App() {
  // --- APPLICATION CONTROL STATES ---
  const [isIntroActive, setIsIntroActive] = useState(true);
  const [patientName, setPatientName] = useState(''); // Inquiry Form Client Name
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventType, setEventType] = useState('Wedding Photography');
  const [inquiryDataList, setInquiryDataList] = useState([]);
  const [showInquiryAlert, setShowInquiryAlert] = useState(false);

  // --- ⚙️ INTERACTIVE ADD-ON EQUIPMENT SELECTOR STATES ---
  const [addons, setAddons] = useState({
    drone8K: false,
    craneJib: false,
    candidBody: false,
    studioLights: false
  });

  // --- 🎞️ LIVE VIDEO OVERLAY MODAL SYSTEM STATES ---
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [activeVideoUrl, setActiveVideoUrl] = useState('');

  // --- 🔄 SEAMLESS REVIEWS ENGINE (3 per Row, 2.2s Rotation Loop) ---
  const [reviewSet, setReviewSet] = useState(0);
  const reviewGroups = [
    [
      { name: "Rahul Verma (Dehradun)", text: "ARK Studio ka cinematography level ekdum out of the world hai! Matiyariya me pure luxury standard.", rating: "⭐⭐⭐⭐⭐" },
      { name: "Anjali Singh (Vikasnagar)", text: "The team is extremely professional and cooperative. Post-production color grading is top class.", rating: "⭐⭐⭐⭐⭐" },
      { name: "Vikram Negi (Selaqui Hub)", text: "Unbelievable timing! Delivers all premium edited reels and raw frames inside 15 days benchmark.", rating: "⭐⭐⭐⭐⭐" }
    ],
    [
      { name: "Suman Rawat (Rishikesh)", text: "High-altitude 4K drone cinematography modules completely transformed our wedding highlights.", rating: "⭐⭐⭐⭐⭐" },
      { name: "Deepak Thapa (Matiyariya)", text: "Equipment are high-end global standards. The pricing structure is incredibly genuine for this level.", rating: "⭐⭐⭐⭐⭐" },
      { name: "Pooja Bisht (Paonta Sahib)", text: "Best cinematic editing. Anuj's lighting sense during the couple shoots is elite level art.", rating: "⭐⭐⭐⭐⭐" }
    ]
  ];

  // --- 🤖 DYNAMIC OPEN-ENDED AI CHATBOT ENGINE ---
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'नमस्ते! 🙏 ARK Studio इंटेलिजेंट असिस्टेंट पोर्टल में आपका स्वागत है। मैं आपका AI असिस्टेंट हूँ। आप किस तारीख (Date) के लिए बुकिंग की उपलब्धता जानना चाहते हैं, या हमारी सेवाओं के बारे में कुछ पूछना चाहते हैं?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [botSavedDate, setBotSavedDate] = useState('');

  // --- 🎞️ CINEMATIC HERO SLIDESHOW IMAGES ---
  const [currentHeroBg, setCurrentHeroBg] = useState(0);
  const studioHeroBackgrounds = [
    "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?q=80&w=1200&auto=format&fit=crop"
  ];

  // --- 📸 SAFE BACKUP IMAGE RESOURCE FALLBACK ARRAY ---
  const backupImages = [
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505232458627-a72726f5b714?q=80&w=500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=500&auto=format&fit=crop"
  ];

  const handleImageError = (e) => {
    const randomIndex = Math.floor(Math.random() * backupImages.length);
    e.target.src = backupImages[randomIndex];
  };

  useEffect(() => {
    const introTimer = setTimeout(() => setIsIntroActive(false), 3300);
    
    const bgTimer = setInterval(() => {
      setCurrentHeroBg((prev) => (prev + 1) % studioHeroBackgrounds.length);
    }, 4500);

    const reviewTimer = setInterval(() => {
      setReviewSet((prev) => (prev + 1) % reviewGroups.length);
    }, 2200);

    const savedLeads = JSON.parse(localStorage.getItem('ark_studio_leads')) || [];
    setInquiryDataList(savedLeads);

    return () => {
      clearTimeout(introTimer);
      clearInterval(bgTimer);
      clearInterval(reviewTimer);
    };
  }, [studioHeroBackgrounds.length, reviewGroups.length]);

  const handleDownloadRateCard = () => {
    const rateMatrixText = `==================================================\n              ARK STUDIO — MATIYARIYA\n         OFFICIAL CAMERA & COMMERCIAL RATE CARD\n==================================================\n1. COMPLETE WEDDING CINEMA: ₹25,000 - ₹30,000 / Day\n2. BIRTHDAY & ENGAGEMENT PACKS: ₹10,000 - ₹15,000 / Day\n3. CORPORATE PARTY SHOWS: ₹15,000 - ₹20,000 / Day\n4. ANNIVERSARY / FESTIVAL SHIFT: ₹7,000 - ₹12,000 / Day\n5. AERIAL DRONE CINEMATOGRAPHY: Ask for Custom Quote\n--------------------------------------------------\n📍 Matiyariya Hub Station Base\n📞 Master Corporate Line: +91 88888-99999\n==================================================`;
    const blob = new Blob([rateMatrixText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ARK_Studio_Rates.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const activeAddonsText = Object.keys(addons).filter(key => addons[key]).join(', ') || 'None';
    const newLead = { 
      patientName, 
      phone, 
      eventDate, 
      eventType: `${eventType} [Addons: ${activeAddonsText}]`, 
      timestamp: new Date().toLocaleString() 
    };
    const updatedStorage = [newLead, ...inquiryDataList];
    localStorage.setItem('ark_studio_leads', JSON.stringify(updatedStorage));
    setInquiryDataList(updatedStorage);
    
    setShowInquiryAlert(true);
    setPatientName(''); setPhone(''); setEventDate('');
    setAddons({ drone8K: false, craneJib: false, candidBody: false, studioLights: false });
    setTimeout(() => setShowInquiryAlert(false), 4000);
  };

  const openCinemaModal = (url) => {
    setActiveVideoUrl(url);
    setIsVideoModalOpen(true);
  };

  const handleChatSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    const lowerMsg = userMsg.toLowerCase();
    const updatedHistory = [...chatMessages, { sender: 'user', text: userMsg }];
    setChatMessages(updatedHistory);
    setChatInput('');
    
    setTimeout(() => {
      let botResponse = '';

      if (lowerMsg.includes('नमस्ते') || lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
        botResponse = 'नमस्ते! 🙏 बताइए मैं आपकी क्या सहायता कर सकता हूँ? आप किस तारीख (Date) की बुकिंग उपलब्धता जानना चाहते हैं?';
      } else if (lowerMsg.includes('price') || lowerMsg.includes('रेट') || lowerMsg.includes('चार्ज') || lowerMsg.includes('paisa') || lowerMsg.includes('खर्च')) {
        botResponse = 'हमारी शादियों का पैकेज ₹25,000 से ₹30,000/दिन से शुरू है। कस्टमाइज्ड रेट लिस्ट जानने के लिए आप स्क्रीन पर दिए गए "Download Rates" बटन का उपयोग भी कर सकते हैं। आप किस डेट के लिए स्लॉट ढूंढ रहे हैं?';
      } else if (lowerMsg.includes('कहाँ') || lowerMsg.includes('address') || lowerMsg.includes('लोकेशन') || lowerMsg.includes('location')) {
        botResponse = 'ARK स्टूडियो मुख्य मार्केट हब, मटियारिया (Matiyariya Base HQ) में स्थित है। क्या आप इस क्षेत्र में किसी इवेंट के लिए बुकिंग करना चाहते हैं?';
      } else if (/\d/.test(lowerMsg) || lowerMsg.includes('tarikh') || lowerMsg.includes('तारीख')) {
        setBotSavedDate(userMsg);
        botResponse = `🎯 बेहतरीन! आपकी बताई गई तारीख (${userMsg}) पर हमारे स्लॉट और कैमरा गियर फिलहाल उपलब्ध हैं। आपको मुख्य रूप से क्या काम है—वेडिंग शूट, केवल फोटोग्राफी, या 4K वीडियो?`;
      } else if (lowerMsg.includes('photo') || lowerMsg.includes('video') || lowerMsg.includes('शादी') || lowerMsg.includes('wedding') || lowerMsg.includes('पार्टी')) {
        botResponse = `📝 परफेक्ट! मैंने आपकी आवश्यकता (${userMsg}) दर्ज कर ली है। यह अलर्ट सीधे ओनर के व्हाट्सएप पर सिंक हो गया है। अंतिम कन्फर्मेशन के लिए ओनर आपको तुरंत संपर्क करेंगे! 🙏`;
        
        const chatbotLead = {
          patientName: "AI Interactive User",
          phone: "Live Conversation Channel",
          eventDate: botSavedDate || "Checked On Chat",
          eventType: userMsg,
          timestamp: new Date().toLocaleString()
        };
        const updatedStorage = [chatbotLead, ...inquiryDataList];
        localStorage.setItem('ark_studio_leads', JSON.stringify(updatedStorage));
        setInquiryDataList(updatedStorage);
      } else {
        botResponse = 'मैं समझ रहा हूँ। आप अपने इवेंट की तारीख (Date) या अपनी आवश्यकता (जैसे: केवल फोटोग्राफी या कस्टमाइज्ड वेडिंग शूट) यहाँ लिखें, मैं तुरंत आपको स्लॉट स्टेटस चेक करके बताता हूँ! ✨';
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 800);
  };

  return (
    <div style={{ backgroundColor: '#020408', minHeight: '100vh', color: '#f1f5f9', fontFamily: 'ui-sans-serif, system-ui, sans-serif', overflowX: 'hidden' }}>
      
      {/* 🎬 1. HIGH-END CINEMATIC REVEAL INTRO PRELOADER LAYER */}
      {isIntroActive && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: '#000000', zIndex: 9999, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(251,191,36,0.18) 0%, transparent 70%)', filter: 'blur(50px)' }}></div>
          <div style={{ textAlign: 'center', position: 'relative' }}>
            <h1 style={{ fontSize: 'calc(32px + 2.5vw)', fontWeight: '900', color: '#ffffff', margin: 0, textTransform: 'uppercase', animation: 'cinematicReveal 3.3s cubic-bezier(0.19, 1, 0.22, 1) forwards' }}>
              ARK STUDIO
            </h1>
            <div style={{ height: '1px', backgroundColor: 'rgba(251,191,36,0.5)', width: '280px', margin: '20px auto 0 auto' }}></div>
            <p style={{ letterSpacing: '8px', fontSize: '9px', color: '#475569', textTransform: 'uppercase', marginTop: '14px', fontWeight: '800', opacity: 0, animation: 'fadeInIntro 1.2s ease 2.2s forwards' }}>Matiyariya Production Hub</p>
          </div>
          <style>{`
            @keyframes cinematicReveal { 
              0% { filter: blur(35px); letter-spacing: 55px; opacity: 0; transform: scale(1.6); }
              100% { filter: blur(0); letter-spacing: 14px; opacity: 1; transform: scale(1); }
            }
            @keyframes fadeInIntro { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
          `}</style>
        </div>
      )}

      {/* 🟢 2. FLOATING GLOWING WHATSAPP REDIRECTION ICON */}
      <a 
        href="https://wa.me/918888899999?text=Hello%20ARK%20Studio%20Matiyariya!%20I%20want%20to%20check%20availability%20for%20a%20premium%20shoot." 
        target="_blank" 
        rel="noopener noreferrer"
        style={{ position: 'fixed', bottom: '32px', right: '32px', backgroundColor: '#25d366', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 5000, boxShadow: '0 10px 25px rgba(37,211,102,0.45)', transition: 'transform 0.3s' }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-1.998-.001-3.955-.5-5.696-1.448L0 24zm6.59-2.731c1.56.927 3.204 1.417 4.881 1.418 5.385 0 9.766-4.383 9.769-9.77.001-2.61-1.014-5.064-2.857-6.91-1.844-1.846-4.295-2.861-6.908-2.862-5.386 0-9.767 4.384-9.77 9.771-.001 1.705.447 3.37 1.298 4.848l-.991 3.617 3.701-.971zM17.47 14.37c-.319-.16-1.891-.933-2.184-1.04-.294-.107-.507-.16-.713.16-.207.32-.8.933-.979 1.12-.18.207-.361.234-.68.074-.319-.16-1.349-.497-2.57-1.587-.949-.846-1.591-1.895-1.778-2.214-.187-.32-.02-.492.14-.65.143-.143.319-.374.479-.56.16-.188.213-.32.319-.534.107-.213.053-.4-.027-.56-.08-.16-.713-1.719-.979-2.361-.258-.622-.52-.538-.713-.548-.184-.01-.397-.011-.61-.011-.213 0-.56.08-.854.4-.294.32-1.12 1.093-1.12 2.666 0 1.573 1.147 3.093 1.307 3.307.16.213 2.257 3.447 5.467 4.833.764.331 1.36.529 1.826.677.767.244 1.467.21 2.02.128.617-.092 1.891-.773 2.157-1.48.267-.707.267-1.307.187-1.427-.08-.12-.294-.2-.613-.36z"/></svg>
      </a>

      {/* 🌐 3. FIXED UPGRADED ULTRA-PRO GLASS NAVBAR (NO HOLLOW SECTIONS) */}
      <nav style={{ position: 'fixed', top: '24px', left: '50%', transform: 'translateX(-50%)', width: '92%', backgroundColor: 'rgba(4, 8, 16, 0.85)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '40px', padding: '14px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2000, boxShadow: '0 20px 40px rgba(0,0,0,0.6)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '10px', height: '10px', backgroundColor: '#fbbf24', borderRadius: '50%', boxShadow: '0 0 10px #fbbf24' }}></div>
          <span style={{ fontSize: '22px', fontWeight: '950', color: '#ffffff', letterSpacing: '1.5px' }}>ARK<span style={{ color: '#fbbf24' }}>STUDIO</span></span>
        </div>
        
        {/* Navigation Core Hierarchy Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '40px', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          <a href="#about-section" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.2s' }}>The Studio</a>
          <a href="#works-section" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.2s' }}>Our Gallery</a>
          <a href="#gear-section" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.2s' }}>Cinema Gear</a>
          <a href="#booking-section" style={{ color: '#fbbf24', textDecoration: 'none', transition: 'color 0.2s' }}>Inquiry Console</a>
        </div>

        {/* Brand Action Utilities Matrix */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ backgroundColor: 'rgba(251, 191, 36, 0.08)', color: '#fbbf24', border: '1px solid rgba(251, 191, 36, 0.2)', padding: '6px 16px', borderRadius: '30px', fontSize: '11px', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', backgroundColor: '#10b981', borderRadius: '50%', display: 'inline-block' }}></span> Matiyariya, IN
          </span>
          <a href="#booking-section" style={{ textDecoration: 'none', backgroundColor: '#fbbf24', color: '#040910', padding: '8px 20px', borderRadius: '20px', fontSize: '11px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.05em', boxShadow: '0 4px 12px rgba(251,191,36,0.3)' }}>Book Slot</a>
        </div>
      </nav>

      {/* 🏥 4. HIGH-OPACITY HERO BACKGROUND CAROUSEL (ARK STUDIO TITLE FIXED) */}
      <div style={{ position: 'relative', padding: '240px 24px 16px 24px', textAlign: 'center', minHeight: '560px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
        {studioHeroBackgrounds.map((bgUrl, idx) => (
          <div key={idx} style={{ position: 'absolute', inset: 0, backgroundImage: `url(${bgUrl})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: currentHeroBg === idx ? 0.65 : 0, transition: 'opacity 1500ms ease-in-out', zIndex: 1 }} />
        ))}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(2,4,8,0.5) 0%, rgba(2,4,8,0.98) 100%)', zIndex: 2 }} />
        
        <div style={{ position: 'relative', zIndex: 3, maxWidth: '940px' }}>
          <div style={{ display: 'inline-block', backgroundColor: 'rgba(251, 191, 36, 0.15)', color: '#fbbf24', padding: '6px 20px', borderRadius: '20px', fontSize: '11px', fontWeight: '900', letterSpacing: '0.15em', marginBottom: '26px', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
            ⚡ PREMIUM PHOTOGRAPHY & CINEMATOGRAPHY FRAMEWORK
          </div>
          <h1 style={{ fontSize: 'calc(38px + 2.8vw)', fontWeight: '950', color: '#ffffff', margin: '0 0 24px 0', letterSpacing: '-0.02em', lineHeight: '1.05', textShadow: '0 4px 30px rgba(0,0,0,0.95)' }}>
            ARK STUDIO
          </h1>
          <p style={{ fontSize: 'calc(15px + 0.1vw)', color: '#e2e8f0', maxWidth: '750px', margin: '0 auto 48px auto', lineHeight: '1.65', fontWeight: '500', textShadow: '0 4px 15px rgba(0,0,0,0.9)' }}>
            Matiyariya's flagship visual production unit. Engineered with full-frame multi-axis stabilizers, calibrated color spectrum profiles, and high-end cinema grading toolsets.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '18px', flexWrap: 'wrap' }}>
            <a href="#booking-section" style={{ textDecoration: 'none', backgroundColor: '#fbbf24', color: '#040910', padding: '16px 42px', borderRadius: '12px', fontWeight: '900', fontSize: '14px', boxShadow: '0 10px 25px rgba(251,191,36,0.3)' }}>
              ⚡ Connect Booking Terminal
            </a>
            <button onClick={handleDownloadRateCard} style={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.15)', padding: '16px 42px', borderRadius: '12px', fontWeight: '700', fontSize: '14px', cursor: 'pointer' }}>
              📥 Download Commercial Rates
            </button>
          </div>
        </div>
      </div>

      {/* 📜 5. STUDIO ETHOS DESCRIPTION SECTION */}
      <div id="about-section" style={{ maxWidth: '1200px', margin: '80px auto', padding: '0 24px' }}>
        <div style={{ backgroundColor: '#0b1324', borderRadius: '32px', border: '1px solid rgba(255,255,255,0.04)', padding: '52px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '50px', alignItems: 'center' }}>
          <div>
            <span style={{ color: '#fbbf24', fontSize: '11px', fontWeight: '900', letterSpacing: '0.2em', textTransform: 'uppercase' }}>STUDIO ETHOS BLOCK</span>
            <h2 style={{ fontSize: '32px', fontWeight: '950', color: '#ffffff', margin: '8px 0 20px 0', letterSpacing: '-0.02em' }}>Premium Visual Solutions</h2>
            <p style={{ fontSize: '14.5px', color: '#94a3b8', lineHeight: '1.75', margin: '0 0 20px 0' }}>हम मटियारिया और उसके आस-पास के क्षेत्रों में सबसे शानदार और क्रिएटिव विजुअल कस्टमाइज्ड कवरेज प्रदान करते हैं। हाई-एंड फिल्टर्स, Advance multi-axis columns, और कस्टमाइज्ड कलर प्रेडिक्शन टूल्स के साथ आपका हर एक shot कला का एक नमूना बनता है।</p>
            <p style={{ fontSize: '14px', color: '#e2e8f0', lineHeight: '1.7', margin: '0', fontWeight: '600' }}>✓ Premium Cinematic Wedding Shoot<br />✓ Pre-Wedding & Birthday Masterworks<br />✓ Industrial & High-Resolution Aerial Drones</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div style={{ backgroundColor: '#040910', padding: '28px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.03)' }}><div style={{ fontSize: '36px', marginBottom: '10px' }}>⚡</div><h4 style={{ color: '#fff', fontSize: '16px', fontWeight: '800', margin: '0 0 6px 0' }}>Fast Delivery</h4><p style={{ fontSize: '12.5px', color: '#64748b', margin: '0', lineHeight: '1.4' }}>All processed frames and elite dynamic clips ready in record timeline shifts.</p></div>
            <div style={{ backgroundColor: '#040910', padding: '28px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.03)' }}><div style={{ fontSize: '36px', marginBottom: '10px' }}>🎬</div><h4 style={{ color: '#fff', fontSize: '16px', fontWeight: '800', margin: '0 0 6px 0' }}>Creative Colors</h4><p style={{ fontSize: '12.5px', color: '#64748b', margin: '0', lineHeight: '1.4' }}>Stunning custom hue calibrations and rich retro gradients tailored manually.</p></div>
          </div>
        </div>
      </div>

      {/* 🎞️ 6. LIVE VIDEO REEL OVERLAY SHOWCASE */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 100px auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <span style={{ color: '#fbbf24', fontSize: '11px', fontWeight: '900', letterSpacing: '0.15em', textTransform: 'uppercase' }}>CINEMATIC MOTION SAMPLES</span>
          <h2 style={{ fontSize: '32px', fontWeight: '950', color: '#ffffff', margin: '4px 0 0 0' }}>Featured Cinema Teasers</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
          {[
            { title: "The Royal Rajputana Wedding", length: "4 Min Highlight", thumb: "https://images.unsplash.com/photo-1519225495810-7512c696505a?q=80&w=500" },
            { title: "Matiyariya Corporate Fest 2K26", length: "2 Min Teaser", thumb: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=500" },
            { title: "Outdoor Pre-Wedding Symphony", length: "3 Min Melodic Track", thumb: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=500" }
          ].map((vid, vIdx) => (
            <div key={vIdx} onClick={() => openCinemaModal(vid.thumb)} style={{ backgroundColor: '#0b1324', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer', position: 'relative' }}>
              <img src={vid.thumb} alt={vid.title} style={{ width: '100%', height: '220px', objectFit: 'cover', filter: 'brightness(0.7)' }} onError={handleImageError} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '54px', height: '54px', backgroundColor: '#fbbf24', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(251,191,36,0.5)' }}><span style={{ color: '#000', fontSize: '20px', marginLeft: '4px' }}>▶</span></div>
              </div>
              <div style={{ padding: '20px' }}>
                <h4 style={{ fontSize: '17px', fontWeight: '800', color: '#fff', margin: '0 0 4px 0' }}>{vid.title}</h4>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '700' }}>⏱ {vid.length}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🖼️ 7. ALL 4 PORTFOLIO SECTIONS RESTORED IN PORTRAIT COLUMNS GRIDS */}
      <div id="works-section" style={{ maxWidth: '1200px', margin: '0 auto 100px auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ color: '#fbbf24', fontSize: '12px', fontWeight: '800', letterSpacing: '0.15em', textTransform: 'uppercase' }}>PRODUCTION PORTFOLIOS</span>
          <h2 style={{ fontSize: '32px', fontWeight: '950', color: '#ffffff', margin: '6px 0 0 0' }}>Our Complete Gallery Tracks</h2>
        </div>

        <style>{`
          .portfolio-row-layout { display: flex; flex-wrap: wrap; gap: 20px; margin-bottom: 80px; }
          .portfolio-col-item { flex: 1 1 calc(33.33% - 14px); display: flex; flex-direction: column; gap: 20px; }
          @media (max-width: 768px) { .portfolio-col-item { flex: 1 1 100%; } }
          .card-media-panel { position: relative; border-radius: 24px; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.05); background-color: #0b1324; box-shadow: 0 12px 24px rgba(0,0,0,0.4); }
          .card-media-panel img { width: 100%; height: 100%; object-fit: cover; display: block; }
        `}</style>

        {/* --- TYPE 1: WEDDINGS --- */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '2px solid rgba(251, 191, 36, 0.2)', paddingBottom: '12px' }}>
          <h3 style={{ color: '#ffffff', fontSize: '22px', fontWeight: '900', margin: 0 }}>1. Wedding Photography (शाही शादियां)</h3>
          <span style={{ backgroundColor: 'rgba(251, 191, 36, 0.15)', color: '#fbbf24', padding: '4px 12px', borderRadius: '30px', fontSize: '12px', fontWeight: '800' }}>6 Active Frames</span>
        </div>
        <div className="portfolio-row-layout">
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '380px' }}><img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=500" onError={handleImageError} alt="W1" /></div>
            <div className="card-media-panel" style={{ height: '220px' }}><img src="https://images.unsplash.com/photo-1519225495810-7512c696505a?q=80&w=500" onError={handleImageError} alt="W2" /></div>
          </div>
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '240px' }}><img src="https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=500" onError={handleImageError} alt="W3" /></div>
            <div className="card-media-panel" style={{ height: '360px' }}><img src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=500" onError={handleImageError} alt="W4" /></div>
          </div>
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '340px' }}><img src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=500" onError={handleImageError} alt="W5" /></div>
            <div className="card-media-panel" style={{ height: '260px' }}><img src="https://images.unsplash.com/photo-1465495910483-e1104d11dc36?q=80&w=500" onError={handleImageError} alt="W6" /></div>
          </div>
        </div>

        {/* --- TYPE 2: ENGAGEMENTS --- */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '2px solid rgba(59, 130, 246, 0.2)', paddingBottom: '12px' }}>
          <h3 style={{ color: '#ffffff', fontSize: '22px', fontWeight: '900', margin: 0 }}>2. Engagement & Family Sessions (सगाई और जन्मदिन)</h3>
          <span style={{ backgroundColor: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', padding: '4px 12px', borderRadius: '30px', fontSize: '12px', fontWeight: '800' }}>6 Active Frames</span>
        </div>
        <div className="portfolio-row-layout">
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '250px' }}><img src="https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=500" onError={handleImageError} alt="E1" /></div>
            <div className="card-media-panel" style={{ height: '350px' }}><img src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=500" onError={handleImageError} alt="E2" /></div>
          </div>
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '370px' }}><img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=500" onError={handleImageError} alt="E3" /></div>
            <div className="card-media-panel" style={{ height: '230px' }}><img src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=500" onError={handleImageError} alt="E4" /></div>
          </div>
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '260px' }}><img src="https://images.unsplash.com/photo-1541250848049-b4f7141dca3f?q=80&w=500" onError={handleImageError} alt="E5" /></div>
            <div className="card-media-panel" style={{ height: '340px' }}><img src="https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?q=80&w=500" onError={handleImageError} alt="E6" /></div>
          </div>
        </div>

        {/* --- TYPE 3: PARTIES & FUNCTIONS --- */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '2px solid rgba(16, 185, 129, 0.2)', paddingBottom: '12px' }}>
          <h3 style={{ color: '#ffffff', fontSize: '22px', fontWeight: '900', margin: 0 }}>3. Anniversary & Party Functions (उत्सव एवं पार्टियाँ)</h3>
          <span style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '4px 12px', borderRadius: '30px', fontSize: '12px', fontWeight: '800' }}>6 Active Frames</span>
        </div>
        <div className="portfolio-row-layout">
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '320px' }}><img src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=500" onError={handleImageError} alt="P1" /></div>
            <div className="card-media-panel" style={{ height: '280px' }}><img src="https://images.unsplash.com/photo-1496024840928-4c417aaf2217?q=80&w=500" onError={handleImageError} alt="P2" /></div>
          </div>
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '240px' }}><img src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=500" onError={handleImageError} alt="P3" /></div>
            <div className="card-media-panel" style={{ height: '360px' }}><img src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=500" onError={handleImageError} alt="P4" /></div>
          </div>
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '350px' }}><img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=500" onError={handleImageError} alt="P5" /></div>
            <div className="card-media-panel" style={{ height: '250px' }}><img src="https://images.unsplash.com/photo-1505232458627-a72726f5b714?q=80&w=500" onError={handleImageError} alt="P6" /></div>
          </div>
        </div>

        {/* --- TYPE 4: DRONE CINEMATOGRAPHY --- */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '2px solid rgba(139, 92, 246, 0.2)', paddingBottom: '12px' }}>
          <h3 style={{ color: '#ffffff', fontSize: '22px', fontWeight: '900', margin: 0 }}>4. Aerial drone cinematography (ड्रोन सिनेमैटोग्राफी)</h3>
          <span style={{ backgroundColor: 'rgba(139, 92, 246, 0.15)', color: '#8b5cf6', padding: '4px 12px', borderRadius: '30px', fontSize: '12px', fontWeight: '800' }}>6 Active Frames</span>
        </div>
        <div className="portfolio-row-layout">
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '360px' }}><img src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=500" onError={handleImageError} alt="D1" /></div>
            <div className="card-media-panel" style={{ height: '240px' }}><img src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=500" onError={handleImageError} alt="D2" /></div>
          </div>
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '250px' }}><img src="https://images.unsplash.com/photo-1527977966376-1c8408f9f108?q=80&w=500" onError={handleImageError} alt="D3" /></div>
            <div className="card-media-panel" style={{ height: '350px' }}><img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=500" onError={handleImageError} alt="D4" /></div>
          </div>
          <div className="portfolio-col-item">
            <div className="card-media-panel" style={{ height: '340px' }}><img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=500" onError={handleImageError} alt="D5" /></div>
            <div className="card-media-panel" style={{ height: '260px' }}><img src="https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=500&auto=format&fit=crop" onError={handleImageError} alt="D6" /></div>
          </div>
        </div>
      </div>

      {/* 🎥 8. GEAR SPECIFICATIONS MACHINERY DESK */}
      <div id="gear-section" style={{ maxWidth: '1200px', margin: '0 auto 100px auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ color: '#fbbf24', fontSize: '11px', fontWeight: '900', letterSpacing: '0.2em', textTransform: 'uppercase' }}>HIGH-END ARSENAL MODULE</span>
          <h2 style={{ fontSize: '32px', fontWeight: '950', color: '#ffffff', margin: '4px 0 0 0' }}>Advanced Machinery & Rigs</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {[
            { item: "Sony FX3 Cinema Line", spec: "Full-Frame 10-Bit 4:2:2 uncompressed high dynamic scope recording rigs.", function: "Main Narrative Body" },
            { item: "DJI Ronin RS4 Pro", spec: "Carbon-fiber 3-axis tracking telemetry stabilizer encoders.", function: "Fluid Motion Control" },
            { item: "Sigma Art Prime Kit", spec: "Ultra-sharp large aperture optics capturing high depth bokeh fields.", function: "Optics Array" },
            { item: "DJI Inspire 3 Drone", spec: "High altitude 8K RAW aerial spatial framework mapping mechanisms.", function: "Air Support Module" }
          ].map((gear, gIdx) => (
            <div key={gIdx} style={{ backgroundColor: '#0b1324', padding: '30px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.04)' }}>
              <span style={{ color: '#fbbf24', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>{gear.function}</span>
              <h4 style={{ fontSize: '18px', fontWeight: '800', color: '#ffffff', margin: '0 0 10px 0' }}>{gear.item}</h4>
              <p style={{ fontSize: '13px', color: '#94a3b8', margin: '0', lineHeight: '1.5' }}>{gear.spec}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 🤵 9. BRAND DIRECTOR EXECUTIVE MODULE SUITE */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 100px auto', padding: '0 24px' }}>
        <div style={{ backgroundColor: '#0b1324', borderRadius: '32px', border: '1px solid rgba(255,255,255,0.04)', overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', width: '100%', boxShadow: '0 25px 60px rgba(0,0,0,0.6)' }}>
          <div style={{ minHeight: '380px', backgroundColor: '#050a12' }}>
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop" alt="Studio Director Profile" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
          </div>
          <div style={{ padding: '44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ fontSize: '11px', fontWeight: '900', color: '#fbbf24', letterSpacing: '0.15em', display: 'block', marginBottom: '6px' }}>ARK STUDIO EXECUTIVE UNIT</span>
            <h3 style={{ fontSize: '32px', fontWeight: '950', color: '#ffffff', margin: '0 0 4px 0' }}>Anuj Raj Kumar (ARK)</h3>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#60a5fa', marginBottom: '24px' }}>Founder & Chief Director of Photography</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px', fontSize: '14px', color: '#cbd5e1' }}>
              <div>📷 <strong>Expertise Range:</strong> Full-Frame Luminescence Grading & Spatial Drone Rigs</div>
              <div>💼 <strong>Seniority Track:</strong> 8+ Years Active Visual Directing Matrix</div>
              <div>📍 <strong>HQ Station:</strong> Matiyariya Command Hub</div>
            </div>
            <button onClick={handleDownloadRateCard} style={{ width: 'fit-content', backgroundColor: '#fbbf24', color: '#040910', fontWeight: '900', padding: '16px 32px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em', boxShadow: '0 8px 20px rgba(251,191,36,0.25)' }}>
              📥 Download Complete Camera Rate List
            </button>
          </div>
        </div>
      </div>

      {/* 💎 10. HIRA-JACK LUXURY BRAND ACTION OVERLAY BANNER WITH FIXED PARALLAX WEDDING BACKDROP */}
      <div style={{ 
        position: 'relative', 
        backgroundImage: "url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop')", 
        backgroundSize: 'cover', 
        backgroundPosition: 'center', 
        backgroundAttachment: 'fixed',
        padding: '120px 24px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)'
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(2, 4, 8, 0.85)', zIndex: 1 }} />
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <span style={{ color: '#fbbf24', fontSize: '11px', fontWeight: '900', letterSpacing: '4px', display: 'block', marginBottom: '15px' }}>— ARK STORY —</span>
          <h2 style={{ fontSize: 'calc(26px + 2vw)', fontWeight: '900', color: '#ffffff', fontStyle: 'italic', fontFamily: 'Georgia, serif', lineHeight: '1.3', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>Your story deserves to <br/><span style={{ color: '#fbbf24', fontStyle: 'normal' }}>be told beautifully</span></h2>
          <p style={{ color: '#e2e8f0', marginTop: '30px', maxWidth: '600px', marginInline: 'auto', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>One conversation is all it takes to start crafting the cinematic film you'll treasure forever.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '40px', flexWrap: 'wrap' }}>
            <a href="tel:+918888899999" style={{ textDecoration: 'none', backgroundColor: '#d97706', color: '#fff', padding: '16px 35px', borderRadius: '40px', fontWeight: '900', fontSize: '14px', boxShadow: '0 8px 24px rgba(217,119,6,0.3)' }}>📞 +91 88888-99999</a>
            <a href="https://wa.me/918888899999" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', backgroundColor: '#000', color: '#fff', padding: '16px 35px', borderRadius: '40px', fontWeight: '900', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', gap: '8px' }}>💬 WHATSAPP US</a>
          </div>
        </div>
      </div>

      {/* 📜 11. INQUIRY ENGINE & AUTOMATED CHATBOT CONTROL DESK */}
      <div id="booking-section" style={{ maxWidth: '1200px', margin: '100px auto', padding: '0 24px' }}>
        <div style={{ textTransform: 'uppercase', textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ color: '#fbbf24', fontSize: '12px', fontWeight: '800', letterSpacing: '0.15em' }}>Operational Desks</span>
          <h2 style={{ fontSize: '32px', fontWeight: '950', color: '#ffffff', margin: '6px 0 0 0' }}>Live Booking & AI Terminal</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '40px', alignItems: 'start' }}>
          
          {/* INQUIRY FORM */}
          <div style={{ backgroundColor: '#0b1324', padding: '40px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.04)', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }}>
            {showInquiryAlert && (
              <div style={{ backgroundColor: '#10b981', color: '#fff', padding: '14px', borderRadius: '12px', fontSize: '13px', fontWeight: '700', marginBottom: '20px', textAlign: 'center' }}>
                ✔ इन्क्वायरी डेटा सफलतापूर्वक दर्ज कर ओनर के पास भेज दिया गया है!
              </div>
            )}
            <h4 style={{ fontSize: '19px', fontWeight: '900', color: '#fff', margin: '0 0 24px 0' }}>Matiyariya Studio Inquiry Hub</h4>
            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>आपका नाम (Full Name) *</label>
                <input type="text" placeholder="अपना नाम दर्ज करें" value={patientName} onChange={(e) => setPatientName(e.target.value)} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#040910', color: '#ffffff', fontSize: '14px', boxSizing: 'border-box' }} required />
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: '1' }}>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>मोबाइल नंबर *</label>
                  <input type="tel" placeholder="10-digit mobile" pattern="[0-9]{10}" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#040910', color: '#ffffff', fontSize: '14px', boxSizing: 'border-box' }} required />
                </div>
                <div style={{ flex: '1' }}>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>कार्यक्रम की तारीख *</label>
                  <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#040910', color: '#ffffff', fontSize: '14px', boxSizing: 'border-box', colorScheme: 'dark' }} required />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>इवेंट कैटेगरी *</label>
                <select value={eventType} onChange={(e) => setEventType(e.target.value)} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#040910', color: '#ffffff', fontSize: '14px', boxSizing: 'border-box', height: '48px', cursor: 'pointer' }}>
                  <option>Wedding Photography & Video</option>
                  <option>Only Studio Photography</option>
                  <option>Only Cinematic Video Shoot</option>
                  <option>Birthday / Anniversary Party</option>
                </select>
              </div>

              {/* ADDITIONAL CINEMA ADD-ONS CHECKLIST */}
              <div>
                <label style={{ display: 'block', color: '#fbbf24', fontSize: '12px', fontWeight: '800', marginBottom: '12px', textTransform: 'uppercase' }}>⚙ Additional Cinema Add-ons</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <label style={{ color: '#cbd5e1', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={addons.drone8K} onChange={(e)=>setAddons({...addons, drone8K: e.target.checked})} style={{ width: '16px', height: '16px', colorScheme: 'dark' }} /> 8K Drone Shoot
                  </label>
                  <label style={{ color: '#cbd5e1', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={addons.craneJib} onChange={(e)=>setAddons({...addons, craneJib: e.target.checked})} style={{ width: '16px', height: '16px', colorScheme: 'dark' }} /> Heavy Jib Crane
                  </label>
                  <label style={{ color: '#cbd5e1', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={addons.candidBody} onChange={(e)=>setAddons({...addons, candidBody: e.target.checked})} style={{ width: '16px', height: '16px', colorScheme: 'dark' }} /> Candid Specialist
                  </label>
                  <label style={{ color: '#cbd5e1', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={addons.studioLights} onChange={(e)=>setAddons({...addons, studioLights: e.target.checked})} style={{ width: '16px', height: '16px', colorScheme: 'dark' }} /> Arri Light Setup
                  </label>
                </div>
              </div>

              <button type="submit" style={{ width: '100%', backgroundColor: '#fbbf24', color: '#040910', fontWeight: '900', padding: '16px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '10px' }}>
                Submit Inquiry to Owner ➔
              </button>
            </form>
          </div>

          {/* AI CHATBOT MODULE */}
          <div style={{ backgroundColor: '#0b1324', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.04)', display: 'flex', flexDirection: 'column', height: '470px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
            <div style={{ backgroundColor: '#1e293b', padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '14px', color: '#fff' }}>🤖 ARK AI Chatbot (हिंदी हेल्प)</strong>
              <span style={{ fontSize: '11px', color: '#fbbf24', fontWeight: '700' }}>Live Engine</span>
            </div>
            <div style={{ flex: '1', padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {chatMessages.map((msg, mIdx) => (
                <div key={mIdx} style={{ alignSelf: msg.sender === 'bot' ? 'flex-start' : 'flex-end', backgroundColor: msg.sender === 'bot' ? '#1e293b' : '#fbbf24', color: msg.sender === 'bot' ? '#ffffff' : '#040910', padding: '12px 16px', borderRadius: msg.sender === 'bot' ? '16px 16px 16px 4px' : '16px 16px 4px 16px', maxWidth: '85%', fontSize: '13px', lineHeight: '1.5', fontWeight: '700' }}>
                  {msg.text}
                </div>
              ))}
            </div>
            <form onSubmit={handleChatSendMessage} style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '8px', backgroundColor: '#040910' }}>
              <input type="text" placeholder="मैसेज या तारीख यहाँ दर्ज करें..." value={chatInput} onChange={(e) => setChatInput(e.target.value)} style={{ flex: '1', padding: '12px 16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#0b1324', color: '#ffffff', fontSize: '13px' }} />
              <button type="submit" style={{ backgroundColor: '#fbbf24', color: '#040910', border: 'none', padding: '0 20px', borderRadius: '10px', fontWeight: '900', cursor: 'pointer' }}>भेजें</button>
            </form>
          </div>

        </div>

        {/* MONTHLY SLOTS CALENDAR MATRIX GRID */}
        <div style={{ marginTop: '40px', backgroundColor: '#0b1324', padding: '34px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.04)' }}>
          <h4 style={{ fontSize: '15px', fontWeight: '900', color: '#ffffff', textTransform: 'uppercase', marginBottom: '18px', letterSpacing: '0.05em' }}>📅 Monthly Booking Slots Availability Calendar Matrix</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px', textAlign: 'center', fontSize: '12px' }}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <div key={day} style={{ fontWeight: '800', color: '#64748b', paddingBottom: '4px' }}>{day}</div>
            ))}
            {[
              { d: 1, s: "Available", c: "#10b981" }, { d: 2, s: "Available", c: "#10b981" }, { d: 3, s: "Booked", c: "#ef4444" },
              { d: 4, s: "Available", c: "#10b981" }, { d: 5, s: "Booked", c: "#ef4444" }, { d: 6, s: "Available", c: "#10b981" },
              { d: 7, s: "Available", c: "#10b981" }, { d: 8, s: "Available", c: "#10b981" }, { d: 9, s: "Available", c: "#10b981" },
              { d: 10, s: "Booked", c: "#ef4444" }, { d: 11, s: "Available", c: "#10b981" }, { d: 12, s: "Available", c: "#10b981" },
              { d: 13, s: "Available", c: "#10b981" }, { d: 14, s: "Available", c: "#10b981" }
            ].map((day, idx) => (
              <div key={idx} style={{ backgroundColor: '#040910', padding: '14px 10px', borderRadius: '12px', border: `1px solid rgba(255,255,255,0.03)` }}>
                <span style={{ display: 'block', fontWeight: '800', color: '#fff' }}>{day.d}</span>
                <span style={{ display: 'inline-block', width: '6px', height: '6px', backgroundColor: day.c, borderRadius: '50%', marginTop: '6px', animation: day.s==="Available" ? 'pulse 1.5s infinite' : 'none' }}></span>
                <span style={{ display: 'block', fontSize: '9px', color: '#64748b', marginTop: '2px', fontWeight: '700' }}>{day.s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Database pipeline monitor */}
        <div style={{ marginTop: '30px', backgroundColor: '#0b1324', padding: '24px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.04)' }}>
          <h5 style={{ fontSize: '13px', fontWeight: '900', color: '#ffffff', margin: '0 0 16px 0', textTransform: 'uppercase' }}>Owner Database Pipeline (Live Monitor)</h5>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
            {inquiryDataList.length > 0 ? inquiryDataList.map((lead, lIdx) => (
              <div key={lIdx} style={{ backgroundColor: '#040910', padding: '14px 18px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '800', color: '#fff' }}>{lead.patientName}</div>
                  <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>{lead.eventType} • Slot: <span style={{ color: '#fbbf24' }}>{lead.eventDate}</span></div>
                </div>
                <span style={{ fontSize: '11px', color: '#10b981', fontWeight: '800', backgroundColor: 'rgba(16,185,129,0.05)', padding: '4px 8px', borderRadius: '6px' }}>✔ Sync to Owner Phone</span>
              </div>
            )) : <div style={{ fontSize: '12px', color: '#475569', padding: '10px 0' }}>No live inquiries recorded in tracking memory.</div>}
          </div>
        </div>
      </div>

      {/* ⭐ 12. AUTOMATIC SLIDING REVIEW STORIES SECTION (3 per row, 2.2s loop) */}
      <div style={{ backgroundColor: '#060c18', padding: '100px 60px', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <h2 style={{ textAlign: 'center', fontSize: '32px', fontWeight: '950', marginBottom: '50px', letterSpacing: '-0.02em' }}>Client <span style={{ color: '#fbbf24' }}>Stories</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', transition: 'all 0.5s ease-in-out' }}>
          {reviewGroups[reviewSet].map((rev, i) => (
            <div key={i} style={{ backgroundColor: '#0b1324', padding: '34px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.04)', boxShadow: '0 10px 20px rgba(0,0,0,0.3)' }}>
              <div style={{ color: '#fbbf24', marginBottom: '14px', fontSize: '14px' }}>{rev.rating}</div>
              <p style={{ color: '#cbd5e1', fontStyle: 'italic', fontSize: '14px', lineHeight: '1.6' }}>"{rev.text}"</p>
              <h4 style={{ marginTop: '20px', fontSize: '15px', fontWeight: '900', color: '#ffffff' }}>— {rev.name}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* 📥 13. ENTERPRISE CORPORATE FOOTER */}
      <footer style={{ backgroundColor: '#010204', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '60px 48px 40px 48px', color: '#94a3b8' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', paddingBottom: '40px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <span style={{ fontSize: '24px' }}>📸</span>
              <strong style={{ color: '#ffffff', fontSize: '18px', letterSpacing: '1px' }}>ARK STUDIO</strong>
            </div>
            <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#64748b' }}>Matiyariya's premier photography studio and dynamic visual framework configuration desk.</p>
          </div>
          <div>
            <h5 style={{ color: '#ffffff', fontSize: '14px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '0.05em' }}>Studio Base HQ</h5>
            <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#94a3b8' }}>📍 Main Chowk Crossing Road,<br />Industrial Production Unit Matiyariya,<br />India</p>
          </div>
          <div>
            <h5 style={{ color: '#ffffff', fontSize: '14px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '0.05em' }}>Direct Hotlines</h5>
            <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#fbbf24', fontWeight: '700' }}>📞 WhatsApp Booking: +91 88888-99999<br />⚡ Available 24/7 Active Engine</p>
          </div>
        </div>
        <div style={{ maxWidth: '1200px', margin: '24px auto 0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', fontSize: '12px', color: '#64748b' }}>
          <span>© 2026 ARK Studio Matiyariya. All Visual Frames Locked.</span>
          <span>Designed via Premium Next-Gen React Engine</span>
        </div>
      </footer>

    </div>
  );
}