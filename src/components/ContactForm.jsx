import React, { useState } from "react";

const API_URL = "https://vernanbackend.ezlab.in/api/contact-us/";

function validateEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validatePhone(phone){
  return /^(\+?\d{7,15})$/.test(phone);
}

export default function ContactForm(){
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  function handleChange(e){
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: undefined }));
    setSuccessMsg("");
  }

  function validate(){
    const err = {};
    if(!form.name.trim()) err.name = "Name is required";
    if(!form.email.trim()) err.email = "Email is required";
    else if(!validateEmail(form.email)) err.email = "Invalid email";
    if(!form.phone.trim()) err.phone = "Phone is required";
    else if(!validatePhone(form.phone)) err.phone = "Invalid phone number";
    if(!form.message.trim()) err.message = "Message is required";
    return err;
  }

  async function handleSubmit(e){
    e.preventDefault();
    const err = validate();
    if(Object.keys(err).length){
      setErrors(err);
      return;
    }

    setLoading(true);
    setErrors({});
    setSuccessMsg("");

    try{
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          message: form.message.trim()
        })
      });

      if(res.ok){
        const data = await res.json();
        console.log("API returned:", data);
        setSuccessMsg("Form Submitted");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        let text = await res.text();
        setErrors({ submit: `Server responded with ${res.status}: ${text}` });
      }
    } catch(err){
      setErrors({ submit: "Network error or CORS blocked the request." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="bg-white/3 p-6 rounded-lg max-w-3xl mx-auto">
    
      <h3 className="text-2xl mb-4">Contact Us</h3>
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className={`w-full p-3 rounded bg-white/5 border ${errors.name ? "border-red-400" : "border-transparent"}`}
              placeholder="Your name"
            />
            {errors.name && <p className="text-sm text-red-400 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full p-3 rounded bg-white/5 border ${errors.email ? "border-red-400" : "border-transparent"}`}
              placeholder="you@domain.com"
            />
            {errors.email && <p className="text-sm text-red-400 mt-1">{errors.email}</p>}
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm mb-1">Phone</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className={`w-full p-3 rounded bg-white/5 border ${errors.phone ? "border-red-400" : "border-transparent"}`}
            placeholder=""
          />
          {errors.phone && <p className="text-sm text-red-400 mt-1">{errors.phone}</p>}
        </div>

        <div className="mt-4">
          <label className="block text-sm mb-1">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            className={`w-full p-3 rounded bg-white/5 border ${errors.message ? "border-red-400" : "border-transparent"}`}
            placeholder="Your message..."
          />
          {errors.message && <p className="text-sm text-red-400 mt-1">{errors.message}</p>}
        </div>

        {errors.submit && <p className="text-sm text-red-400 mt-3">{errors.submit}</p>}

        <div className="mt-4 flex items-center gap-4">
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-3 bg-white text-gray-900 rounded disabled:opacity-60"
          >
            {loading ? "Sending..." : "Submit"}
          </button>
          {successMsg && <p className="text-green-300">{successMsg}</p>}
        </div>
      </form>
      
      
    </section>
  );
}
