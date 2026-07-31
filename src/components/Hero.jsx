function Hero() {
  const stats = [
    {
      title: "10K+",
      description: "Happy Customers",
    },
    {
      title: "250+",
      description: "Projects Completed",
    },
    {
      title: "99%",
      description: "Client Satisfaction",
    },
  ];

  return (
    <section
    
      id="home"
      className="scroll-mt-28 relative overflow-hidden bg-[#111315] text-white min-h-[82vh] flex items-center">

    <div className="absolute inset-0">

  <div className="absolute -top-40 -left-40 w-[650px] h-[650px] rounded-full bg-[#d9e4de] opacity-25 blur-[170px]"></div>

  <div className="absolute bottom-0 right-0 w-[650px] h-[650px] rounded-full bg-[#22272c] opacity-80 blur-[180px]"></div>

    </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-14 w-full">

        <div className="text-center">

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Building Digital
            <br />
            Experiences
            <br />
            <span className="text-teal-400">
            That Matter.
            </span>
            </h1>

          <p className="mt-5 text-lg text-gray-400 max-w-3xl mx-auto leading-8">
            Helping startups and businesses create beautiful,
            fast and scalable digital experiences with
            modern technologies.
          </p>

          <button className="mt-6 border border-white/20 bg-[#181B20] text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black hover:scale-105 active:scale-95 duration-300 shadow-xl hover:border-teal-400 hover:shadow-[0_15px_40px_rgba(20,184,166,0.15)]">
            Get Started
          </button>

        </div>

        {/* Statistics Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-20">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-[#181B20] backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-2xl text-center hover:-translate-y-5 active:scale-[0.98] transition duration-500 hover:border-teal-400 hover:shadow-[0_15px_40px_rgba(20,184,166,0.15)]"
            >
              <h2 className="text-4xl font-bold">
                {item.title}
              </h2>

              <p className="mt-3 text-gray-400">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Hero;