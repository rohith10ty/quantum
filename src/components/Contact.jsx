import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { fullName, email, phone, subject, message } = form;

    if (
      !fullName ||
      !email ||
      !phone ||
      !subject ||
      !message
    ) {
      alert("Please fill all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email.");
      return;
    }

    setSuccess("Form submitted successfully!");

    setForm({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="scroll-mt-28 pb-32 bg-[#111315]">
      <div className="max-w-3xl mx-auto px-6">

        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-white">
            Contact Us
          </h2>

          <p className="mt-4 text-gray-400">
            We'd love to hear from you.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#181B20] p-8 rounded-3xl border border-white/10 shadow-2xl space-y-5"
        >

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            className="w-full p-4 bg-[#111315] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-teal-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-4 bg-[#111315] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-teal-400"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full p-4 bg-[#111315] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-teal-400"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            className="w-full p-4 bg-[#111315] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-teal-400"
          />

          <textarea
            rows="5"
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            className="w-full p-4 bg-[#111315] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-teal-400"
          ></textarea>

          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 hover:scale-105 active:scale-95 duration-300 shadow-xl"
            >
              Submit
            </button>

            <button
              type="button"
              onClick={() =>
                setForm({
                  fullName: "",
                  email: "",
                  phone: "",
                  subject: "",
                  message: "",
                })
              }
              className="border border-white/10 bg-[#20242b] text-white px-8 py-3 rounded-full hover:bg-white hover:text-black active:scale-95 duration-300 shadow-xl"
            >
              Reset
            </button>
          </div>

          {success && (
            <p className="text-teal-400 text-lg font-semibold">
              {success}
            </p>
          )}

        </form>
      </div>
    </section>
  );
}

export default Contact;