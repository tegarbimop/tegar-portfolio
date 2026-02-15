"use client"

import { useState } from "react"

export default function Contact() {
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, message }),
  })

  alert("Message sent!")
  setName("")
  setMessage("")
}

  return (
    <section id="contact" className="py-20 bg-black text-white">
  <div className="max-w-3xl mx-auto px-6">
    <h2 className="text-3xl font-bold mb-6">Contact</h2>
    
    <input
      type="text"
      placeholder="Your Name"
      className="w-full mb-4 p-3 rounded bg-zinc-900 border border-zinc-700"
    />

    <textarea
      placeholder="Your Message"
      className="w-full mb-4 p-3 rounded bg-zinc-900 border border-zinc-700"
    />

    <button className="w-full bg-white text-black py-3 rounded font-semibold hover:opacity-80 transition">
      Send
    </button>
  </div>
</section>
  )
}