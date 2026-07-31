function Features() {
  const features = [
    {
      title: "⚡ Blazing Performance",
      description:
        "Optimized applications that deliver excellent speed and smooth user experience.",
    },
    {
      title: "🌐 Adaptive Experiences",
      description:
        "Fully responsive layouts that work perfectly on all devices and screen sizes.",
    },
    {
      title: "🚀 Modern Technology",
      description:
        "Built using the latest React and Tailwind CSS best practices.",
    },
    {
      title: "🔒 Secure Solutions",
      description:
        "Reliable and secure applications with clean architecture and maintainable code.",
    },
    {
      title: "🔧 Flexible Solutions",
      description:
        "Flexible components that can be customized to fit different business needs.",
    },
    {
      title: "🤝 24/7 Support",
      description:
        "Dedicated support to ensure your application continues running smoothly.",
    },
  ];

  return (
    <section className="py-10 bg-[#111315]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-white">
            Why Choose Quantum?
          </h2>

          <p className="mt-4 text-gray-400">
            Discover the features that make us the perfect technology partner.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-[#181B20] p-8 rounded-3xl border border-white/10 shadow-2xl hover:shadow-2xl hover:-translate-y-4 active:scale-[0.98] transition duration-500 hover:border-teal-400 hover:shadow-[0_15px_40px_rgba(20,184,166,0.15)]"
            >
              <h3 className="text-2xl font-semibold text-teal-400 group-hover:text-white duration-300">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-400 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;