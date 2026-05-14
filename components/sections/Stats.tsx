import Container from "../ui/Container";

const stats = [
  {
    number: "50+",
    label: "Projects Completed",
  },
  {
    number: "20+",
    label: "Happy Clients",
  },
  {
    number: "99%",
    label: "Client Satisfaction",
  },
];

export default function Stats() {
  return (
    <section className="py-24 border-y border-white/10">
      <Container>

        <div className="grid md:grid-cols-3 gap-10 text-center">

          {stats.map((stat) => (
            <div key={stat.label}>
              <h3 className="text-5xl font-bold text-yellow-500">
                {stat.number}
              </h3>

              <p className="mt-4 text-gray-400">
                {stat.label}
              </p>
            </div>
          ))}

        </div>

      </Container>
    </section>
  );
}