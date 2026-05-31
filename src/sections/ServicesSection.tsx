import FadeIn from "../components/FadeIn";

const services = [
  {
    number: "01",
    title: "AI Applications",
    description:
      "Building intelligent applications powered by Generative AI, LLMs, automation workflows, and modern AI frameworks.",
  },
  {
    number: "02",
    title: "Machine Learning",
    description:
      "Developing predictive models, data-driven solutions, and intelligent systems using modern machine learning techniques.",
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "Creating responsive, modern, and performance-focused web applications with React, TypeScript, and Tailwind CSS.",
  },
  {
    number: "04",
    title: "Python Automation",
    description:
      "Automating repetitive workflows, data processing tasks, and business operations using Python-based solutions.",
  },
  {
    number: "05",
    title: "Prompt Engineering",
    description:
      "Designing effective AI prompts and workflows to improve accuracy, creativity, and productivity in AI systems.",
  },
];

export default function ServicesSection() {
  return (
    <section
      className="
      bg-white
      text-[#0C0C0C]
      rounded-t-[40px]
      sm:rounded-t-[50px]
      md:rounded-t-[60px]
      px-5
      sm:px-8
      md:px-10
      py-20
      sm:py-24
      md:py-32
      "
    >
      <FadeIn>
        <h2
          className="
          text-center
          font-black
          uppercase
          leading-none
          tracking-tight
          mb-16
          sm:mb-20
          md:mb-28
          "
          style={{
            fontSize: "clamp(3rem,12vw,160px)",
          }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {services.map((service, index) => (
          <FadeIn
            key={service.number}
            delay={index * 0.1}
          >
            <div
              className="
              border-b
              border-black/15
              py-8
              sm:py-10
              md:py-12
              "
            >
              <div
                className="
                flex
                flex-col
                md:flex-row
                gap-6
                md:gap-12
                "
              >
                <div
                  className="
                  font-black
                  leading-none
                  shrink-0
                  "
                  style={{
                    fontSize: "clamp(3rem,10vw,140px)",
                  }}
                >
                  {service.number}
                </div>

                <div className="flex flex-col gap-3">
                  <h3
                    className="
                    uppercase
                    font-medium
                    "
                    style={{
                      fontSize: "clamp(1rem,2.2vw,2.1rem)",
                    }}
                  >
                    {service.title}
                  </h3>

                  <p
                    className="
                    font-light
                    leading-relaxed
                    opacity-60
                    max-w-2xl
                    "
                    style={{
                      fontSize: "clamp(0.85rem,1.6vw,1.25rem)",
                    }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}