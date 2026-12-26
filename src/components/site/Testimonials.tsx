import { testimonials } from "@/data/home";

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-coal px-5 py-20 lg:px-16 lg:py-28">
      <h2 className="wide text-4xl leading-tight sm:text-5xl">What clients say</h2>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {testimonials.map((item) => (
          <figure key={item.name}>
            <blockquote className="text-2xl leading-snug">{item.quote}</blockquote>
            <figcaption className="mt-4 text-mist">{item.name}, {item.place}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
