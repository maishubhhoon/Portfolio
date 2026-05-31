import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactSection() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

    emailjs.sendForm(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  form.current,
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY
)
      .then(() => {
        setStatus("Thanks for reaching out! I'll get back to you soon.");
        form.current?.reset();
      })
      .catch((error) => {
  console.log(error);
  setStatus(`Failed: ${error.text || error.message}`);
});
  };

  return (
    <section
      id="contact"
      className="min-h-screen px-6 py-24 bg-black text-white"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold mb-4">
          Contact Me
        </h2>

        <p className="text-zinc-400 mb-12">
          Interested in working together, internships, freelance projects,
          or collaborations? Send me a message.
        </p>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="space-y-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows={6}
            required
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800"
          />

          <button
            type="submit"
            className="px-8 py-4 rounded-xl bg-yellow-400 text-black font-semibold hover:scale-105 transition"
          >
            Send Message
          </button>
        </form>

        {status && (
          <p className="mt-6 text-green-400">
            {status}
          </p>
        )}

        <div className="mt-12 border-t border-zinc-800 pt-8">
          <p className="text-lg">
            📧 shubhamdhoke2345@gmail.com
          </p>

          <p className="text-lg mt-3">
            📱 +91 8788580122
          </p>
        </div>
      </div>
    </section>
  );
}