import Container from "../ui/Container";

export default function About() {
  return (
    <section id="about" className="py-28 border-t border-white/10">
      <Container>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <p className="text-yellow-500 font-medium mb-4">
              ABOUT NEXORA
            </p>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              We Create Experiences That Elevate Brands
            </h2>
          </div>

          <div>
            <p className="text-gray-400 text-lg leading-relaxed">
              NEXORA is focused on building premium digital products,
              scalable websites, and visually exceptional experiences
              that help businesses grow in the modern digital world.
            </p>

            <button className="mt-8 bg-yellow-500 text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
              Learn More
            </button>
          </div>

        </div>

      </Container>
    </section>
  );
}