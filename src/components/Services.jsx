function Services() {
  const services = [
    {
      title: "Web Development",
      description:
        "We build fast, responsive, and modern websites using the latest technologies.",
    },
    {
      title: "UI / UX Design",
      description:
        "Creating clean, user-friendly, and visually appealing interfaces for your business.",
    },
    {
      title: "Digital Solutions",
      description:
        "Helping businesses grow with scalable and innovative digital products.",
    },
  ];

  return (
    <section id="services" className="scroll-mt-28 py-10 bg-[#111315]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-white">
            Our Services
          </h2>

          <p className="mt-4 text-gray-400">
            We provide high-quality digital services to help businesses succeed.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-[#181B20] rounded-3xl border border-white/10 shadow-2xl p-8 hover:shadow-2xl hover:-translate-y-4 active:scale-[0.98] transition duration-500 hover:border-teal-400 hover:shadow-[0_15px_40px_rgba(20,184,166,0.15)]"
            >
              <h3 className="text-2xl font-semibold text-teal-400 group-hover:text-white duration-300">
                {service.title}
              </h3>

              <p className="mt-4 text-gray-400 leading-7">
                {service.description}
              </p>

              <button className="mt-8 border border-white/10 bg-[#20242b] text-white px-6 py-3 rounded-full hover:bg-white hover:text-black duration-300">
                Learn More
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;