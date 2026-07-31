function About() {
  return (
    <section id="about" className="scroll-mt-28 py-20 bg-[#111315]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-white">
            About Quantum
          </h2>

          <p className="mt-4 text-gray-400 max-w-3xl mx-auto">
            Quantum is a modern technology company dedicated to creating innovative digital experiences. We specialize in building fast, scalable, and user-centric web applications that help businesses grow through cutting-edge technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Mission */}

          <div className="group bg-[#181B20] rounded-3xl border border-white/10 shadow-2xl p-10 transition-all duration-500 hover:-translate-y-3 active:scale-[0.98] hover:border-teal-400 hover:shadow-[0_15px_40px_rgba(20,184,166,0.15)]">
            <h3 className="text-2xl font-semibold text-teal-400 group-hover:text-white duration-300 mb-4">
              Our Mission
            </h3>

            <p className="text-gray-400 leading-7">
              Our mission is to empower businesses with innovative technology,
              exceptional user experiences, and reliable digital products that
              drive growth and success.
            </p>
          </div>

          {/* Vision */}

            <div className="group bg-[#181B20] rounded-3xl border border-white/10 shadow-2xl p-10 transition-all duration-500 hover:-translate-y-3 active:scale-[0.98] hover:border-teal-400 hover:shadow-[0_15px_40px_rgba(20,184,166,0.15)]">
            <h3 className="text-2xl font-semibold text-teal-400 group-hover:text-white duration-300 mb-4">
              Our Vision
            </h3>

            <p className="text-gray-400 leading-7">
              Our vision is to become a trusted technology partner by
              continuously delivering creative, scalable, and impactful
              solutions for businesses around the world.
            </p>
          </div>

        </div>

        <div className="text-center mt-12">
          <button className="mt-12 border border-white/20 bg-[#181B20] text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black hover:scale-105 active:scale-95 duration-300 shadow-xl">
  Read More
</button>
        </div>

      </div>
    </section>
  );
}

export default About;