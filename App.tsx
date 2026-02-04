
import React, { useState, useEffect, useRef } from 'react';
import { MAIN_PRODUCT, BENGALI_FEATURES, TESTIMONIALS } from './constants';
import { OrderDetails } from './types';
import { getBeautyAssistantResponse } from './geminiService';

// --- Configuration ---
const MY_WHATSAPP_NUMBER = "8801824079796"; 
// আপনার প্রদানকৃত গুগল অ্যাপস স্ক্রিপ্ট ওয়েব অ্যাপ ইউআরএল
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbymewAuZCBwloC-0mH-xQgn3H1VPJTPMG-DzXXhKGQOde3Hf4b9Wti42uURl5kjWto/exec"; 

// --- Components ---

const Header = ({ timeLeft }: { timeLeft: string }) => (
  <div className="bg-orange-600 text-white py-2 px-4 sticky top-0 z-40 shadow-md">
    <div className="max-w-6xl mx-auto flex justify-between items-center text-[10px] md:text-sm font-bold uppercase tracking-tight">
      <span>🔥 বিশেষ ছাড়! ৫০% ডিসকাউন্ট চলছে</span>
      <div className="flex gap-2 items-center">
        <span>অফার শেষ হবে:</span>
        <span className="bg-white text-orange-600 px-2 py-0.5 rounded animate-pulse font-mono">{timeLeft}</span>
      </div>
    </div>
  </div>
);

const FeatureSection = () => (
  <section className="py-12 px-4 bg-white">
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
      {BENGALI_FEATURES.map((f, i) => (
        <div key={i} className="text-center p-6 border border-orange-100 rounded-3xl bg-orange-50/30">
          <div className="text-4xl mb-3">{f.icon}</div>
          <h3 className="text-lg font-bold mb-2 text-slate-800">{f.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{f.description}</p>
        </div>
      ))}
    </div>
  </section>
);

const ComparisonSection = () => (
  <section className="py-12 px-4 bg-slate-50">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-black text-center mb-10">কেন আমাদের জেলটি সেরা?</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-green-500 relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">আমাদের জেল</div>
          <ul className="space-y-4 pt-4">
            <li className="flex items-start gap-2 text-sm">✅ <span className="text-slate-700">১০০% ন্যাচারাল অরেঞ্জ এক্সট্রাক্ট</span></li>
            <li className="flex items-start gap-2 text-sm">✅ <span className="text-slate-700">ত্বকের কোনো ক্ষতি করে না</span></li>
            <li className="flex items-start gap-2 text-sm">✅ <span className="text-slate-700">একবার ব্যবহারেই ফলাফল</span></li>
          </ul>
        </div>
        <div className="bg-slate-100 p-6 rounded-3xl border-2 border-slate-200">
          <div className="text-center text-slate-400 font-bold mb-4 uppercase text-xs tracking-wider">সাধারণ জেল</div>
          <ul className="space-y-4">
            <li className="flex items-start gap-2 text-sm opacity-50">❌ <span>ক্ষতিকর কেমিক্যাল থাকে</span></li>
            <li className="flex items-start gap-2 text-sm opacity-50">❌ <span>ত্বক রুক্ষ হয়ে যায়</span></li>
            <li className="flex items-start gap-2 text-sm opacity-50">❌ <span>ফলাফল পেতে অনেক সময় লাগে</span></li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const FloatingAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'আসসালামু আলাইকুম! অরেঞ্জ গ্লো বিউটি অ্যাসিস্ট্যান্ট হিসেবে আমি আপনাকে কীভাবে সাহায্য করতে পারি?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    const userMsg = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue('');
    setIsTyping(true);

    const response = await getBeautyAssistantResponse(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: response || '' }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {isOpen ? (
        <div className="bg-white w-80 md:w-96 h-[450px] rounded-3xl shadow-2xl border-4 border-orange-500 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="orange-gradient p-4 flex justify-between items-center text-white">
            <span className="font-bold flex items-center gap-2">✨ বিউটি এক্সপার্ট</span>
            <button onClick={() => setIsOpen(false)} className="hover:bg-black/10 p-1 rounded-full">✕</button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-orange-50/20">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-orange-600 text-white rounded-tr-none' : 'bg-white shadow-sm text-slate-800 rounded-tl-none border border-orange-100'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-orange-100 p-3 rounded-2xl text-xs animate-pulse">টাইপ করছে...</div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div className="p-3 border-t bg-white flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="আপনার প্রশ্ন লিখুন..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
            />
            <button onClick={handleSend} className="bg-orange-600 text-white p-2 rounded-full hover:bg-orange-700">
              <svg className="w-5 h-5 rotate-90" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="orange-gradient text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform border-4 border-white"
        >
          <div className="relative">
             <span className="text-xl">👩‍⚕️</span>
          </div>
        </button>
      )}
    </div>
  );
};

const WhatsAppButton = () => (
  <a 
    href={`https://wa.me/${MY_WHATSAPP_NUMBER}?text=${encodeURIComponent("আসসালামু আলাইকুম, আমি অরেঞ্জ এক্সফোলিয়েটিং জেল সম্পর্কে জানতে চাই।")}`}
    target="_blank"
    className="fixed bottom-6 left-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform floating border-4 border-white"
  >
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 448 512">
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.7-30.6-38.2-3.2-5.6-.3-8.6 2.4-11.3 2.5-2.4 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.6 5.5-9.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
    </svg>
  </a>
);

export default function App() {
  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    fullName: '',
    phoneNumber: '',
    address: '',
    quantity: 1,
    paymentMethod: 'COD'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600);
  const [stock, setStock] = useState(127);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(prev => (prev > 0 ? prev - 1 : 0)), 1000);
    const stockTimer = setInterval(() => setStock(prev => (prev > 7 ? prev - Math.floor(Math.random() * 2) : prev)), 15000);
    return () => { clearInterval(timer); clearInterval(stockTimer); };
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderDetails.fullName || !orderDetails.phoneNumber || !orderDetails.address) return;
    
    setIsSubmitting(true);

    const totalAmount = MAIN_PRODUCT.price * orderDetails.quantity;

    try {
      // ১. আপনার দেওয়া গুগল শিট ইউআরএল-এ ডাটা পাঠানো
      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: orderDetails.fullName,
          phoneNumber: orderDetails.phoneNumber,
          address: orderDetails.address,
          quantity: orderDetails.quantity,
          total: totalAmount,
          date: new Date().toLocaleString('bn-BD')
        }),
      });

      // ২. হোয়াটসঅ্যাপ মেসেজ ফরম্যাট
      const message = `*নতুন অর্ডার এসেছে!* 🛍️\n\n` +
                      `👤 কাস্টমারের নাম: ${orderDetails.fullName}\n` +
                      `📞 ফোন নাম্বার: ${orderDetails.phoneNumber}\n` +
                      `🏠 ঠিকানা: ${orderDetails.address}\n\n` +
                      `📦 প্রোডাক্ট: ${MAIN_PRODUCT.name}\n` +
                      `🔢 পরিমাণ: ${orderDetails.quantity} টি\n` +
                      `💰 মোট টাকা: ৳${totalAmount}\n` +
                      `💳 পেমেন্ট মোড: ক্যাশ অন ডেলিভারি`;

      const whatsappUrl = `https://wa.me/${MY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      
      // ৩. সাকসেস স্টেট দেখানো
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      // ১ সেকেন্ড পর হোয়াটসঅ্যাপে রিডাইরেক্ট করা
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1000);

    } catch (error) {
      console.error("Submission failed:", error);
      alert("অর্ডার সাবমিট করতে সমস্যা হয়েছে। তবে আপনি হোয়াটসঅ্যাপে সরাসরি মেসেজ দিয়ে অর্ডার করতে পারেন।");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-10 rounded-[3rem] shadow-xl max-w-lg border-2 border-orange-100">
           <div className="w-20 h-20 bg-[#25D366] text-white rounded-full flex items-center justify-center mx-auto mb-6">
             <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6z"/></svg>
           </div>
           <h1 className="text-3xl font-black mb-4">ধন্যবাদ! অর্ডার কনফার্ম হয়েছে।</h1>
           <p className="text-slate-600 mb-8 leading-relaxed">আপনার অর্ডারের তথ্য আমাদের কাছে পৌঁছে গেছে। আমাদের একজন প্রতিনিধি আপনাকে কল দিবে।</p>
           <button onClick={() => setIsSubmitted(false)} className="orange-gradient text-white px-10 py-4 rounded-full font-black text-lg">হোম পেজে ফিরুন</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 overflow-x-hidden pb-24 md:pb-0">
      <Header timeLeft={formatTime(timeLeft)} />

      {/* Hero Section */}
      <section className="relative px-4 pt-10 pb-20 overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6 text-center md:text-left z-10">
            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              বডি এবং ফেস <br/>
              <span className="text-orange-600 underline decoration-orange-200">উজ্জ্বল করার</span> জন্য অরেঞ্জ জেল
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              আপনার ত্বকের কালচে ভাব দূর করে ত্বককে করবে ফর্সা, কোমল ও মসৃণ। কোনো পার্শ্বপ্রতিক্রিয়া ছাড়াই পান উজ্জ্বল ত্বক।
            </p>
            <div className="flex flex-col gap-4">
               <div className="flex justify-center md:justify-start items-center gap-3">
                  <span className="text-3xl font-black text-orange-600">৳{MAIN_PRODUCT.price}</span>
                  <span className="text-xl text-slate-400 line-through">৳{MAIN_PRODUCT.originalPrice}</span>
                  <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-lg text-xs font-bold">৫০% ছাড়</span>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a href="#order" className="orange-gradient text-white py-5 rounded-full font-black text-xl shadow-2xl hover:scale-105 transition-all block text-center">
                    অর্ডার করতে ক্লিক করুন
                  </a>
                  <a 
                    href={`https://wa.me/${MY_WHATSAPP_NUMBER}?text=${encodeURIComponent("আমি অরেঞ্জ এক্সফোলিয়েটিং জেল অর্ডার করতে চাই।")}`}
                    target="_blank"
                    className="bg-[#25D366] text-white py-5 rounded-full font-black text-xl shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
                  >
                    হোয়াটসঅ্যাপে অর্ডার
                  </a>
               </div>
            </div>
            <div className="bg-orange-50 p-3 rounded-2xl inline-flex items-center gap-2 border border-orange-100">
               <span className="flex h-3 w-3 rounded-full bg-red-500 animate-pulse"></span>
               <span className="text-sm font-bold text-red-600">স্টক আছে মাত্র: {stock} টি</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-orange-100 rounded-full blur-3xl opacity-50 -z-10 animate-pulse"></div>
            <img src={MAIN_PRODUCT.image} alt="Product" className="w-full max-w-md mx-auto rounded-[3rem] shadow-2xl border-8 border-white floating" />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg border border-orange-100">
               <div className="flex items-center gap-1 text-orange-400">
                 {"★★★★★".split("").map((s,i)=><span key={i}>{s}</span>)}
               </div>
               <p className="text-[10px] font-bold text-slate-500">১০,০০০+ গ্রাহক সন্তুষ্ট</p>
            </div>
          </div>
        </div>
      </section>

      <FeatureSection />

      {/* Before After Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
           <h2 className="text-3xl font-black text-center mb-10">ব্যবহারের আগে এবং পরে</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                 <div className="relative rounded-3xl overflow-hidden shadow-lg aspect-video bg-slate-200">
                    <img src="https://cdn.jagonews24.com/media/imgAllNew/BG/2023March/tt-20241203121513.jpg" className="w-full h-full object-cover" alt="Before" />
                    <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">Before</div>
                 </div>
                 <p className="text-center font-bold text-slate-500 italic">ত্বক যখন খসখসে ও কালচে থাকে</p>
              </div>
              <div className="space-y-4">
                 <div className="relative rounded-3xl overflow-hidden shadow-lg aspect-video bg-slate-200">
                    <img src="https://i.etsystatic.com/28732980/r/il/e073b6/7181304470/il_fullxfull.7181304470_l82v.jpg" className="w-full h-full object-cover" alt="After" />
                    <div className="absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">After</div>
                 </div>
                 <p className="text-center font-bold text-orange-600 italic">মাত্র কয়েকবার ব্যবহারের পর</p>
              </div>
           </div>
        </div>
      </section>

      <ComparisonSection />

      {/* Testimonials */}
      <section className="py-16 bg-slate-50 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12 text-slate-900 underline decoration-orange-400">কাস্টমারদের মতামত</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-orange-100 flex flex-col items-center text-center">
                 <img src={t.avatar} className="w-20 h-20 rounded-full mb-6 border-4 border-orange-50 object-cover" alt={t.name}/>
                 <div className="text-orange-400 mb-4">{"★★★★★".split("").map((s,i)=><span key={i}>{s}</span>)}</div>
                 <p className="text-slate-600 italic mb-6">"{t.comment}"</p>
                 <h4 className="font-black">{t.name}</h4>
                 <span className="text-xs text-slate-400">{t.location}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Section */}
      <section id="order" className="py-20 bg-orange-600 px-4">
        <div className="max-w-4xl mx-auto">
           <div className="bg-white rounded-[3rem] shadow-2xl p-8 md:p-16 border-8 border-orange-400/30">
              <div className="text-center mb-12">
                 <h2 className="text-3xl font-black mb-4">অর্ডার কনফার্ম করতে ফর্মটি পূরণ করুন</h2>
                 <p className="text-slate-500">আপনার তথ্যগুলো দিয়ে সাবমিট বাটন এ ক্লিক করুন</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-12">
                 <div className="bg-slate-50 p-6 rounded-3xl space-y-4 border border-slate-100 h-fit">
                    <img src={MAIN_PRODUCT.image} className="w-full h-40 object-cover rounded-2xl mb-4" />
                    <h3 className="font-black text-lg">{MAIN_PRODUCT.name}</h3>
                    <div className="flex justify-between items-center text-sm">
                       <span>প্রাইস:</span>
                       <span className="font-black">৳{MAIN_PRODUCT.price}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                       <span>ডেলিভারি চার্জ:</span>
                       <span className="text-green-600 font-bold">ফ্রি</span>
                    </div>
                    <hr className="border-slate-200"/>
                    <div className="flex justify-between items-center text-xl font-black text-orange-600">
                       <span>মোট টাকা:</span>
                       <span>৳{MAIN_PRODUCT.price * orderDetails.quantity}</span>
                    </div>
                    <div className="pt-4 flex flex-col gap-2">
                       <div className="flex items-center gap-2 text-xs font-bold text-slate-500">✅ ক্যাশ অন ডেলিভারি সুবিধা</div>
                       <div className="flex items-center gap-2 text-xs font-bold text-slate-500">✅ সারা বাংলাদেশে হোম ডেলিভারি</div>
                    </div>
                 </div>

                 <form onSubmit={handleOrderSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold mb-2">আপনার নাম (Full Name)</label>
                      <input 
                        required
                        className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-orange-500 outline-none transition-all"
                        placeholder="নাম লিখুন..."
                        value={orderDetails.fullName}
                        onChange={e => setOrderDetails({...orderDetails, fullName: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">মোবাইল নাম্বার (Mobile)</label>
                      <input 
                        required
                        type="tel"
                        className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-orange-500 outline-none transition-all"
                        placeholder="নাম্বার লিখুন..."
                        value={orderDetails.phoneNumber}
                        onChange={e => setOrderDetails({...orderDetails, phoneNumber: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">পূর্ণাঙ্গ ঠিকানা (Full Address)</label>
                      <textarea 
                        required
                        className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-orange-500 outline-none transition-all"
                        rows={3}
                        placeholder="আপনার জেলা ও বিস্তারিত ঠিকানা লিখুন..."
                        value={orderDetails.address}
                        onChange={e => setOrderDetails({...orderDetails, address: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">কত পিস অর্ডার করতে চান?</label>
                      <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl w-fit border border-slate-100">
                         <button type="button" onClick={() => setOrderDetails({...orderDetails, quantity: Math.max(1, orderDetails.quantity - 1)})} className="w-10 h-10 bg-white rounded-xl shadow-sm hover:bg-orange-50">➖</button>
                         <span className="font-black text-lg w-6 text-center">{orderDetails.quantity}</span>
                         <button type="button" onClick={() => setOrderDetails({...orderDetails, quantity: orderDetails.quantity + 1})} className="w-10 h-10 bg-white rounded-xl shadow-sm hover:bg-orange-50">➕</button>
                      </div>
                    </div>
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className={`w-full orange-gradient text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-orange-700/40 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                       {isSubmitting ? (
                         <>
                           <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                           অর্ডার পাঠানো হচ্ছে...
                         </>
                       ) : "অর্ডার নিশ্চিত করুন"}
                    </button>
                 </form>
              </div>
           </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-16 px-4 text-center">
         <div className="max-w-4xl mx-auto space-y-6">
            <h3 className="text-3xl font-black text-orange-500 italic">Orange Glow</h3>
            <p className="text-slate-400 max-w-md mx-auto">সারা বাংলাদেশে বিশ্বস্ততার সাথে আমরা পৌঁছে দিচ্ছি আসল পণ্য। আমাদের সাথে থাকার জন্য ধন্যবাদ।</p>
            <div className="flex justify-center gap-6 text-slate-500 font-bold uppercase text-xs tracking-widest">
               <span>বিকাশ</span>
               <span>নগদ</span>
               <span>রকেট</span>
               <span>ক্যাশ অন ডেলিভারি</span>
            </div>
            <p className="pt-10 text-slate-600 text-[10px]">&copy; {new Date().getFullYear()} Orange Glow Bangladesh. All Rights Reserved.</p>
         </div>
      </footer>

      <FloatingAI />
      <WhatsAppButton />

      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur border-t border-orange-100 z-30">
         <div className="grid grid-cols-2 gap-3">
            <a href="#order" className="orange-gradient text-white py-4 rounded-full font-black text-center block shadow-lg">
               অর্ডার করুন
            </a>
            <a 
              href={`https://wa.me/${MY_WHATSAPP_NUMBER}?text=${encodeURIComponent("আমি অরেঞ্জ জেল অর্ডার করতে চাই।")}`}
              target="_blank"
              className="bg-[#25D366] text-white py-4 rounded-full font-black text-center block shadow-lg flex items-center justify-center gap-2"
            >
              হোয়াটসঅ্যাপ
            </a>
         </div>
      </div>
    </div>
  );
}
