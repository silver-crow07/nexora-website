import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          <div>
            <h3 className="text-2xl font-bold">
              NEXORA
            </h3>

            <p className="text-gray-400 mt-2">
              Premium Digital Experiences
            </p>
          </div>

          <div className="flex gap-6 text-gray-400">
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
          </div>

        </div>

      </Container>
    </footer>
  );
}