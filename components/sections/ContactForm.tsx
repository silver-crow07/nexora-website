"use client";

import { useState } from "react";
import Container from "../ui/Container";
import Button from "../ui/Button";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    console.log(form);

    alert("Message Sent!");
  };

  return (
    <section className="py-28">
      <Container>

        <div className="max-w-3xl mx-auto">

          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold">
              Contact Us
            </h2>

            <p className="mt-4 text-gray-400">
              Let’s discuss your next digital project.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-yellow-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-yellow-500"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows={6}
              required
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-yellow-500"
            />

            <Button>
              Send Message
            </Button>

          </form>

        </div>

      </Container>
    </section>
  );
}