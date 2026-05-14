import Container from "../ui/Container";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Startup Founder",
    text: "NEXORA transformed our online presence completely.",
  },
  {
    name: "Aman Verma",
    role: "Business Owner",
    text: "Premium quality work with excellent support and design.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28">
      <Container>

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            What Clients Say
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="p-8 rounded-3xl bg-white/5 border border-white/10"
            >
              <p className="text-gray-300 leading-relaxed">
                "{item.text}"
              </p>

              <div className="mt-6">
                <h4 className="font-semibold">
                  {item.name}
                </h4>

                <p className="text-gray-500 text-sm">
                  {item.role}
                </p>
              </div>
            </div>
          ))}

        </div>

      </Container>
    </section>
  );
}