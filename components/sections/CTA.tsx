import Container from "../ui/Container";
import Button from "../ui/Button";

export default function CTA() {
  return (
    <section id="contact" className="py-28">
      <Container>

        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-12 text-center">

          <div className="glow top-0 left-1/2 -translate-x-1/2"></div>

          <div className="relative z-10">

            <h2 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto leading-tight">
              Ready To Build Something Exceptional?
            </h2>

            <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
              Let’s create a premium digital experience for your business.
            </p>

            <div className="mt-10">
              <Button>
                Get Started
              </Button>
            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}