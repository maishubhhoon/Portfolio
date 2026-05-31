const videos = [
  {
    src: "/videos/video1.mp4",
    title: "Artificial Intelligence",
    subtitle: "Building intelligent systems that learn and adapt",
  },
  {
    src: "/videos/video2.mp4",
    title: "Advanced Computing",
    subtitle: "Enabling next-generation digital innovation",
  },
  {
    src: "/videos/video3.mp4",
    title: "Neural Networks",
    subtitle: "Powering modern machine learning models",
  },
  {
    src: "/videos/video4.mp4",
    title: "Robotics",
    subtitle: "Building intelligent autonomous systems",
  },
  {
    src: "/videos/video5.mp4",
    title: "Data Visualization",
    subtitle: "Transforming complex data into insights",
  },
  {
    src: "/videos/video6.mp4",
    title: "Semiconductor Technology",
    subtitle: "Powering the future through advanced computing",
  },
];

const row1 = [...videos, ...videos];
const row2 = [...videos].reverse().concat([...videos].reverse());

export default function MarqueeSection() {
  return (
    <section className="bg-[#0C0C0C] py-28 overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-16 px-6">
        <p
          className="
          uppercase
          tracking-[0.35em]
          text-zinc-500
          text-sm
          mb-4
        "
        >
          What I Do
        </p>

        <h2
          className="
          text-white
          text-4xl
          md:text-6xl
          font-light
          leading-tight
          "
        >
          Exploring The Future
          <br />
          Of Intelligent Technology
        </h2>

        <p
          className="
          text-zinc-500
          mt-5
          text-lg
          "
        >
          Artificial Intelligence • Machine Learning • Computing
        </p>
      </div>

      {/* TOP ROW */}
      <div className="relative flex overflow-hidden mb-6">
        <div
          className="
          flex
          gap-6
          min-w-max
          animate-marquee-left
          "
        >
          {row1.map((item, index) => (
            <div
              key={index}
              className="
              group
              relative
              w-[420px]
              h-[270px]
              shrink-0
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/[0.02]
              backdrop-blur-xl
              hover:shadow-[0_0_40px_rgba(168,85,247,0.25)]
              transition-all
              duration-500
              "
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                className="
                h-full
                w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-110
                "
              >
                <source src={item.src} type="video/mp4" />
              </video>

              <div
                className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/95
                via-black/40
                to-transparent
                "
              />

              <div
                className="
                absolute
                left-6
                bottom-6
                translate-y-6
                opacity-0
                transition-all
                duration-500
                group-hover:translate-y-0
                group-hover:opacity-100
                "
              >
                <h3
                  className="
                  text-white
                  text-2xl
                  font-medium
                  tracking-wide
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                  text-zinc-400
                  text-sm
                  max-w-[260px]
                  mt-2
                  "
                >
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM ROW */}
      <div className="relative flex overflow-hidden">
        <div
          className="
          flex
          gap-6
          min-w-max
          animate-marquee-right
          "
        >
          {row2.map((item, index) => (
            <div
              key={index}
              className="
              group
              relative
              w-[420px]
              h-[270px]
              shrink-0
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/[0.02]
              backdrop-blur-xl
              hover:shadow-[0_0_40px_rgba(168,85,247,0.25)]
              transition-all
              duration-500
              "
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                className="
                h-full
                w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-110
                "
              >
                <source src={item.src} type="video/mp4" />
              </video>

              <div
                className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/95
                via-black/40
                to-transparent
                "
              />

              <div
                className="
                absolute
                left-6
                bottom-6
                translate-y-6
                opacity-0
                transition-all
                duration-500
                group-hover:translate-y-0
                group-hover:opacity-100
                "
              >
                <h3
                  className="
                  text-white
                  text-2xl
                  font-medium
                  tracking-wide
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                  text-zinc-400
                  text-sm
                  max-w-[260px]
                  mt-2
                  "
                >
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}