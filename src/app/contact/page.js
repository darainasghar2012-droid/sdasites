"use client";

import { useState } from "react";

export default function Contact(){
 const [status,setStatus]=useState("idle");
 async function submit(event){
  event.preventDefault();
  const form=event.currentTarget;
  setStatus("loading");
  try{
   const response=await fetch("/api/contact",{method:"POST",body:new FormData(form),headers:{Accept:"application/json"}});
   if(!response.ok) throw new Error("Submission failed");
   form.reset(); setStatus("success");
  }catch{setStatus("error");}
 }
 return <main className="page">
  <section className="page-hero"><div className="container"><p className="eyebrow">Contact</p><h1>Have A Project In Mind?</h1><p className="body-copy">Tell us a little about your business and what you&apos;re looking to create. We&apos;d love to hear about your ideas.</p></div></section>
  <section className="section"><div className="container contact-grid">
   <div className="contact-aside"><p className="eyebrow">Project Enquiry</p><h2>Let&apos;s start with the details.</h2><p className="body-copy">Share what you are building, improving, or exploring. Missing information is completely fine.</p></div>
   <form className="contact-form" onSubmit={submit}>
    <div className="field"><label htmlFor="name">Full Name *</label><input id="name" name="name" required autoComplete="name" /></div>
    <div className="field"><label htmlFor="business">Business Name</label><input id="business" name="business" autoComplete="organization" /></div>
    <div className="field"><label htmlFor="email">Email Address *</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
    <div className="field"><label htmlFor="phone">Phone Number</label><input id="phone" name="phone" type="tel" autoComplete="tel" /></div>
    <div className="field"><label htmlFor="service">Type of Service *</label><select id="service" name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Website Design & Development</option><option>AI-Powered Website</option><option>Website Redesign</option><option>SEO</option><option>Other</option></select></div>
    <div className="field"><label htmlFor="budget">Estimated Project Budget</label><select id="budget" name="budget" defaultValue=""><option value="">Select if known</option><option>Under review</option><option>Small project</option><option>Medium project</option><option>Large project</option></select></div>
    <div className="field full"><label htmlFor="details">Project Details *</label><textarea id="details" name="details" rows="6" required /></div>
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex="-1" autoComplete="off" /></div>
    <button className="button button-dark form-submit" type="submit" disabled={status==="loading"}>{status==="loading"?"Sending…":"Send Project Enquiry"} <span>↗</span></button>
    {status==="success"&&<p className="form-status" role="status">Thank you. Your enquiry has been submitted successfully.</p>}
    {status==="configuration"&&<p className="form-status" role="status">This form is ready but submission is not configured yet. Add NEXT_PUBLIC_CONTACT_FORM_URL in the project environment.</p>}
    {status==="error"&&<p className="form-status" role="alert">Your message could not be submitted. Please try again or use the configured email address.</p>}
   </form>
  </div></section>
 </main>
}