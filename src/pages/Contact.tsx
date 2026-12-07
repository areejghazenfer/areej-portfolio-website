import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const WEB3FORMS_KEY = "b80e6d59-2eb1-486f-a428-684ac0f37edb";

const inputClass =
  "w-full bg-transparent border-b border-foreground/20 py-3 font-body text-xs md:text-sm focus:outline-none focus:border-foreground/60 transition-colors placeholder:text-foreground/30";

const labelClass =
  "block font-body text-xs tracking-widest uppercase text-foreground/50 mb-2";

const Contact = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", WEB3FORMS_KEY);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) { setStatus("success"); form.reset(); }
      else setStatus("error");
    } catch { setStatus("error"); }
  };

  return (
    <main className="pt-24 md:pt-32 pb-24 md:pb-40">
      <section className="px-6 md:px-16 lg:px-24 max-w-xl mx-auto">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-display text-4xl md:text-5xl font-light mb-10 tracking-wide"
        >
          Contact
        </motion.h1>

        {/* Book intro call CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center justify-between w-full mb-12 pb-12 border-b border-foreground/10"
        >
          <p className="font-body text-sm text-muted-foreground">Planning a project?</p>
          <Link
            to="/book"
            className="inline-flex items-center min-h-[40px] px-6 bg-foreground text-background font-body text-xs tracking-widest uppercase hover:bg-primary transition-colors duration-300"
          >
            Book an intro call
          </Link>
        </motion.div>

        {/* Simple message form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.26 }}
          onSubmit={handleSubmit}
          className="space-y-8"
        >
          <p className="font-body text-xs text-foreground/50 tracking-widest uppercase">Send a message</p>

          <div>
            <label className={labelClass}>Name</label>
            <input name="name" type="text" className={inputClass} placeholder="Your name" required />
          </div>

          <div>
            <label className={labelClass}>Email</label>
            <input name="email" type="email" className={inputClass} placeholder="your@email.com" required />
          </div>

          <div>
            <label className={labelClass}>Message</label>
            <textarea
              name="message"
              rows={4}
              className={inputClass + " resize-none"}
              placeholder="What's on your mind?"
              required
            />
          </div>

          {status === "success" && (
            <p className="font-body text-xs tracking-wide text-green-700">Message sent — I'll be in touch soon.</p>
          )}
          {status === "error" && (
            <p className="font-body text-xs tracking-wide text-red-600">Something went wrong. Please try again.</p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="font-body text-xs tracking-widest uppercase border border-foreground/30 px-10 py-3 hover:bg-foreground hover:text-background transition-all duration-300 disabled:opacity-40"
          >
            {status === "sending" ? "Sending..." : "Send"}
          </button>
        </motion.form>

      </section>
    </main>
  );
};

export default Contact;
