import FadeIn from "../components/FadeIn";
import ContactButton from "../components/ContactButton";
import Magnet from "../components/Magnet";

export default function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col overflow-x-clip bg-[#0C0C0C]">
      <FadeIn y={-20}>
        <nav className="relative z-50 flex justify-between px-6 md:px-10 pt-6 md:pt-8">
          {["About", "Projects", "Resume"].map((item) => {
  const href =
    item === "Resume"
      ? "/shubham-resume.pdf"
      : `#${item.toLowerCase()}`;

  return (
    <a
      key={item}
      href={href}
      {...(item === "Resume"
        ? { download: true }
        : {})}
      className="
        text-[#D7E2EA]
        font-medium
        uppercase
        tracking-wider
        text-xs
        sm:text-sm
        md:text-lg
        lg:text-[1.4rem]
        transition-opacity
        duration-200
        hover:opacity-70
      "
    >
      {item}
    </a>
  );
})}
        </nav>
      </FadeIn>

      <div className="overflow-hidden">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="
            hero-heading
            font-black
            uppercase
            tracking-tight
            leading-none
            text-center
            px-4
            w-full
            text-[13vw]
            sm:text-[14vw]
            md:text-[15vw]
            lg:text-[16vw]
            mt-6
            sm:mt-4
            md:-mt-5
          "
          >
            Hi, i&apos;m Shubh
          </h1>
        </FadeIn>
      </div>

      <FadeIn delay={0.6} y={30}>
        <div
          className="
          absolute
          left-1/2
          -translate-x-1/2
          z-0
          pointer-events-none
          top-[50%]
          sm:top-auto
          sm:bottom-[-30px]
          "
        >
          <Magnet>
            <img
              src="/images/shubh1.png"
              alt="Jack"
              className="
              w-[180px]
              sm:w-[280px]
              md:w-[440px]
              lg:w-[520px]
              select-none
              pointer-events-none
            "
            />
          </Magnet>
        </div>
      </FadeIn>

      <div className="mt-auto pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 flex justify-between items-end">
        <FadeIn delay={0.35} y={20}>
          <p
            className="
            text-[#D7E2EA]
            font-light
            uppercase
            tracking-wide
            leading-snug
            max-w-[160px]
            sm:max-w-[220px]
            md:max-w-[260px]
          "
            style={{
              fontSize: "clamp(0.75rem,1.4vw,1.5rem)",
            }}
          >
            Artificial Intelligence Engineer & Creative Developer
          </p>
        </FadeIn>

       <FadeIn delay={0.5} y={20}>
    <a href="#contact">
    <ContactButton />
    </a>
    </FadeIn>
      </div>
    </section>
  );
}