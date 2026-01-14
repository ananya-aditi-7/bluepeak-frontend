"use client";

import React, { useEffect, useState, use } from "react";
import { supabase } from "@/lib/supabase";
import { getInternships } from "@/lib/api";
import { Github, CreditCard, Loader2, CheckCircle, ShieldCheck } from "lucide-react";

export default function EnrollPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [user, setUser] = useState<any>(null);
  const [internship, setInternship] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      const data = await getInternships();
      setInternship(data.find((i: any) => String(i.id) === String(id)));
      setLoading(false);
    }
    init();
  }, [id]);

  const handlePayment = async () => {
    // 1. Create Order via FastAPI
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: internship.fee_amount }),
    });
    const order = await res.json();

    // 2. Open Razorpay
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: "INR",
      name: "BluePeak Sprints",
      description: internship.title,
      order_id: order.id,
      handler: async (response: any) => {
        // 3. Verify in Backend
        const verify = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments/verify`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });
        if (verify.ok) window.location.href = "/dashboard?success=true";
      },
      prefill: { name: user?.user_metadata?.full_name, email: user?.email },
      theme: { color: "#4f46e5" },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-10 border border-slate-100">
        <header className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="text-indigo-600" size={32} />
          </div>
          <h1 className="text-2xl font-black">Checkout</h1>
          <p className="text-slate-500 text-sm mt-1">{internship?.title}</p>
        </header>

        <div className="space-y-4 mb-8">
          <div className="flex justify-between font-medium">
            <span className="text-slate-500">Total to Pay</span>
            <span className="text-slate-900">₹{internship?.fee_amount}</span>
          </div>
        </div>

        {!user ? (
          <button onClick={() => supabase.auth.signInWithOAuth({ provider: 'github' })} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2">
            <Github size={20} /> Login with GitHub
          </button>
        ) : (
          <button onClick={handlePayment} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2">
            <CreditCard size={20} /> Pay Now
          </button>
        )}
      </div>
    </main>
  );
}