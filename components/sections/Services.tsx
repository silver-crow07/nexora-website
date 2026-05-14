import Container from "../ui/Container";
import FadeUp from "../ui/FadeUp";

const services = [
    {
        title: "Web Development",
        description:
            "Modern high-performance websites built for scalability and speed.",
    },
    {
        title: "UI/UX Design",
        description:
            "Premium user experiences focused on conversions and elegance.",
    },
    {
        title: "Brand Identity",
        description:
            "Powerful digital branding that helps businesses stand out.",
    },
];

export default function Services() {
    return (
        <section className="py-28" id="services">
            <Container>

                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold">
                        Our Services
                    </h2>

                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        We craft premium digital solutions designed for modern brands.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">

                    {services.map((service) => (
                        <FadeUp key={service.title}>
                            <div
                                className="group p-8 rounded-3xl border border-white/10 bg-white/5 hover:border-yellow-500/40 hover:-translate-y-2 transition duration-300"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center mb-6">
                                    ✦
                                </div>

                                <h3 className="text-2xl font-semibold">
                                    {service.title}
                                </h3>

                                <p className="mt-4 text-gray-400 leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        </FadeUp>
                    ))}

                </div>

            </Container>
        </section>
    );
}