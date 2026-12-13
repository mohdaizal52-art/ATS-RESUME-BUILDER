import { useState, useEffect } from "react";
import axios from "axios";
import GradientButton from "./GradientButton";

const PremiumPricing = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "", plan: "Premium" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [myEnquiries, setMyEnquiries] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(null); // 'card' or 'upi'
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    fetchMyEnquiries();
    const fetchUser = async () => {
      const token = localStorage.getItem("ai_resume_token");
      if (token) {
        try {
          const { data } = await axios.get("http://localhost:5002/api/auth/me", {
            headers: { Authorization: `Bearer ${token}` }
          });
          setFormData({ ...formData, name: data.name, email: data.email });
          if (data.email === "admin12@gmail.com") {
            setIsAdmin(true);
            fetchAllEnquiries();
          }
        } catch (err) {
          console.error(err);
        }
      }
    };
    fetchUser();
  }, []);

  const fetchMyEnquiries = async () => {
    try {
      const token = localStorage.getItem("ai_resume_token");
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const { data } = await axios.get("http://localhost:5002/api/enquiries/my", config);
      setMyEnquiries(data);
    } catch (err) {
      console.error("Fetch My Enquiries Error:", err);
    }
  };

  const fetchAllEnquiries = async () => {
    try {
      const token = localStorage.getItem("ai_resume_token");
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const { data } = await axios.get("http://localhost:5002/api/enquiries", config);
      setMyEnquiries(data);
    } catch (err) {
      console.error("Fetch All Enquiries Error:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("ai_resume_token");
      if (!token) throw new Error("No token found");
      
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const payload = { 
        ...formData, 
        plan: selectedPlan?.name || "Premium" 
      };
      
      console.log("Submitting Enquiry:", payload);
      await axios.post("http://localhost:5002/api/enquiries", payload, config);
      setSuccess(true);
      setShowPayment(false);
      fetchMyEnquiries();
    } catch (err) {
      console.error("Submission Error Details:", err.response?.data || err.message);
      alert(`Submission failed: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("ai_resume_token");
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.put(`http://localhost:5002/api/enquiries/${id}/status`, { status }, config);
      fetchAllEnquiries();
    } catch (err) {
      console.error("Update Status Error:", err);
      alert("Failed to update status");
    }
  };

  const handleBuyNow = (plan) => {
    setSelectedPlan(plan);
    setShowPayment(true);
    setPaymentMethod(null);
  };

  return (
    <div className="space-y-12 py-10 relative">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full -z-10" />

      <div className="text-center space-y-4">
        <div className="inline-block px-4 py-1.5 bg-slate-900 border border-slate-800 rounded-full text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-2">
          {isAdmin ? "Admin Console" : "Premium Access"}
        </div>
        <h2 className="text-5xl font-black text-white uppercase tracking-tighter italic leading-none">
          {isAdmin ? "Enquiry Management" : "Elevate Your Career"}
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
          {isAdmin ? "Monitor and approve premium service requests from users." : "Unlock expert-crafted resumes and career strategies that get you hired at top tech companies."}
        </p>
      </div>

      {!isAdmin && (
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
          {/* Plan Cards */}
          {[
            { name: "Basic", price: "0", color: "slate", features: ["AI Resume Builder", "3 Modern Templates", "Standard PDF Export"] },
            { name: "Professional", price: "499", color: "emerald", popular: true, features: ["All Basic Features", "1-on-1 Expert Review", "Unlimited ATS Scans", "Custom Skill Keywords"] },
            { name: "Premium", price: "999", color: "cyan", features: ["Full Custom Writing", "LinkedIn Optimization", "Job Hunt Strategy", "Priority Support"] }
          ].map((plan) => (
            <div 
              key={plan.name}
              className={`glass-card p-8 border-slate-800/50 flex flex-col transition-all duration-500 hover:translate-y-[-8px] relative group ${
                plan.popular ? "border-emerald-500/40 bg-emerald-500/[0.03]" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-10 translate-y-[-50%] bg-emerald-500 text-black text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-tighter">
                  Most Popular
                </div>
              )}
              <h3 className={`text-2xl font-bold mb-2 italic ${plan.color === 'emerald' ? 'text-emerald-400' : plan.color === 'cyan' ? 'text-cyan-400' : 'text-slate-400'}`}>
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-white">₹{plan.price}</span>
                <span className="text-slate-500 text-sm font-medium">/resume</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                    <svg className={`w-5 h-5 ${plan.color === 'emerald' ? 'text-emerald-500' : plan.color === 'cyan' ? 'text-cyan-500' : 'text-slate-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              {plan.price !== "0" ? (
                <GradientButton onClick={() => handleBuyNow(plan)} className="w-full py-4 text-sm tracking-widest font-black uppercase">
                  Buy {plan.name}
                </GradientButton>
              ) : (
                <button className="w-full py-4 text-sm font-bold text-slate-500 bg-slate-900/50 rounded-2xl border border-slate-800 cursor-default">
                  Included in Free
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-md">
          <div className="glass-card w-full max-w-lg p-8 border-slate-700/50 relative overflow-hidden">
            <button onClick={() => setShowPayment(false)} className="absolute top-4 right-4 text-slate-500 hover:text-white transition">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <h3 className="text-2xl font-black text-white mb-2 italic">Select Payment Method</h3>
            <p className="text-slate-400 text-sm mb-8 font-medium">For {selectedPlan?.name} Plan - ₹{selectedPlan?.price}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <button 
                onClick={() => setPaymentMethod('card')}
                className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${
                  paymentMethod === 'card' ? "border-emerald-500 bg-emerald-500/5" : "border-slate-800 hover:border-slate-700"
                }`}
              >
                <span className="text-2xl">💳</span>
                <span className="text-xs font-bold text-white uppercase tracking-widest">Card</span>
              </button>
              <button 
                onClick={() => setPaymentMethod('upi')}
                className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${
                  paymentMethod === 'upi' ? "border-emerald-500 bg-emerald-500/5" : "border-slate-800 hover:border-slate-700"
                }`}
              >
                <span className="text-2xl">📱</span>
                <span className="text-xs font-bold text-white uppercase tracking-widest">UPI / QR</span>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <input type="text" placeholder="Card Number" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-emerald-500 outline-none" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="MM/YY" className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-emerald-500 outline-none" />
                  <input type="text" placeholder="CVC" className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-emerald-500 outline-none" />
                </div>
                <GradientButton onClick={handleSubmit} className="w-full py-4 font-bold" disabled={loading}>
                  {loading ? "Processing..." : "Pay Now"}
                </GradientButton>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-4 bg-white rounded-2xl inline-block shadow-xl shadow-emerald-500/10">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=mhammadnazeer786-1@oksbi&pn=PremiumUser&cu=INR`} 
                    alt="UPI QR Code" 
                    className="w-48 h-48 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Scan to Pay using Google Pay / PhonePe</p>
                  <p className="text-emerald-400 font-mono text-base bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 break-all select-all">
                    mhammadnazeer786-1@oksbi
                  </p>
                </div>
                <p className="text-[10px] text-slate-500 italic px-8">After successful payment, click verify to submit your details for manual approval.</p>
                <GradientButton onClick={handleSubmit} className="w-full py-4 font-bold" disabled={loading}>
                  {loading ? "Verifying..." : "I have paid, verify now"}
                </GradientButton>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Rest of the component (Enquiry status, Admin management, etc) remains the same but with better styling */}
      {/* ... */}
      <div className="max-w-4xl mx-auto space-y-8 px-6">
        {!isAdmin && myEnquiries.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white px-2 italic uppercase tracking-tighter">Your Applications</h3>
            <div className="grid gap-4">
              {myEnquiries.map((enq) => (
                <div key={enq._id} className="glass-card p-6 flex justify-between items-center border-slate-800/50 bg-slate-900/20 group transition-all">
                  <div className="flex items-center gap-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xs ${
                      enq.plan === 'Premium' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {enq.plan[0]}
                    </div>
                    <div>
                      <p className="text-white font-bold text-base">{enq.plan} Plan</p>
                      <p className="text-xs text-slate-500 font-medium">{new Date(enq.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg ${
                    enq.status === "Accepted" ? "bg-emerald-500 text-black" :
                    enq.status === "Rejected" ? "bg-rose-500 text-white" :
                    "bg-slate-800 text-slate-400"
                  }`}>
                    {enq.status}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {isAdmin && (
          <section className="space-y-6">
            <h3 className="text-xl font-bold text-white italic uppercase tracking-tighter">Pending Requests</h3>
            <div className="grid gap-6">
              {myEnquiries.map((enq) => (
                <div key={enq._id} className="glass-card p-8 border-slate-800/80 bg-slate-900/30 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-4">
                      <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-xl">👤</div>
                      <div>
                        <h4 className="text-white font-black text-xl leading-tight">{enq.name}</h4>
                        <p className="text-slate-500 text-sm font-medium">{enq.email}</p>
                        <div className="flex gap-2 mt-2">
                           <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">Plan: {enq.plan}</span>
                           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-800 px-2 py-0.5 rounded">Status: {enq.status}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => updateStatus(enq._id, "Accepted")}
                        className="px-6 py-2.5 bg-emerald-500 text-black text-[10px] font-black rounded-xl uppercase tracking-widest hover:bg-emerald-400 transition transform active:scale-95"
                      >
                        Accept
                      </button>
                      <button 
                        onClick={() => updateStatus(enq._id, "Rejected")}
                        className="px-6 py-2.5 bg-rose-600 text-white text-[10px] font-black rounded-xl uppercase tracking-widest hover:bg-rose-500 transition transform active:scale-95"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                  {enq.message && (
                    <div className="relative">
                      <div className="absolute -left-2 top-0 bottom-0 w-1 bg-emerald-500/50 rounded-full"></div>
                      <p className="text-slate-300 text-sm italic pl-4 leading-relaxed">"{enq.message}"</p>
                    </div>
                  )}
                  <div className="pt-4 border-t border-slate-800/50 text-[10px] text-slate-600 flex justify-between font-bold uppercase tracking-wider">
                    <span>Received on: {new Date(enq.createdAt).toLocaleString()}</span>
                    <span>ID: {enq._id}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {success && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-md">
          <div className="glass-card p-10 text-center space-y-6 max-w-md border-emerald-500/30">
            <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-emerald-500/50">
              <svg className="w-12 h-12 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">Payment Received!</h2>
              <p className="text-slate-400 font-medium">Your premium request has been submitted for verification. We will update your status shortly.</p>
            </div>
            <GradientButton onClick={() => setSuccess(false)} className="w-full py-4 text-xs font-black uppercase tracking-widest">
              Back to Dashboard
            </GradientButton>
          </div>
        </div>
      )}
    </div>
  );
};

export default PremiumPricing;
