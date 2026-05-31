import FadeIn from "../components/FadeIn";
import AnimatedText from "../components/AnimatedText";
import ContactButton from "../components/ContactButton";
import {
  SiPython,
  SiReact,
  SiFastapi,
  SiStreamlit,
  SiTensorflow,
  SiGit,
  SiGithub,
  SiMysql,
} from "react-icons/si";

const aboutText =
  "I am Shubham Dhoke, a 3rd Year Artificial Intelligence Engineering student at GH Raisoni College of Engineering and Management. I am passionate about Generative AI, Machine Learning, Full-Stack Development, and building intelligent products. I enjoy transforming ideas into practical applications, from AI-powered interview platforms to procedural narrative generation systems.";

const skills = {
  Programming: ["Python", "Java", "JavaScript", "SQL", "C++", "HTML", "CSS", ],
  "AI & ML": ["Machine Learning", "Deep Learning", "Generative AI", "NLP", "LLMs"],
  Frameworks: ["React", "FastAPI", "Streamlit", "TensorFlow"],
  Tools: ["Git", "GitHub", "VS Code", "Spyder", "Jupyter Notebook"],
};

const techStack = [
  { name: "Python", icon: SiPython },
  { name: "React", icon: SiReact },
  { name: "FastAPI", icon: SiFastapi },
  { name: "Streamlit", icon: SiStreamlit },
  { name: "TensorFlow", icon: SiTensorflow },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "MySQL", icon: SiMysql },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="
        relative
        min-h-screen
        px-5
        sm:px-8
        md:px-10
        py-20
        flex
        items-center
        justify-center
        overflow-hidden
      "
    >

      <div
        className="
          relative
          z-20
          flex
          flex-col
          items-center
          gap-16
          sm:gap-20
          md:gap-24
          w-full
        "
      >
        <div
          className="
            flex
            flex-col
            items-center
            gap-10
            sm:gap-14
            md:gap-16
            w-full
          "
        >
          <FadeIn y={40}>
            <h2
              className="
                hero-heading
                text-center
                font-black
                uppercase
                leading-none
                tracking-tight
              "
              style={{
                fontSize: "clamp(3rem,10vw,130px)",
              }}
            >
              About Me
            </h2>
          </FadeIn>

          <AnimatedText
            text={aboutText}
            className="
              text-[#D7E2EA]
              font-medium
              text-center
              leading-[1.9]
              tracking-wide
              max-w-[1100px]
              px-4
              text-base
              md:text-lg
            "
          />

          {/* Skills Section */}
          <FadeIn y={30}>
            <div className="grid md:grid-cols-2 gap-6 max-w-6xl w-full px-4">
              {Object.entries(skills).map(([category, items]) => (
                <div
                  key={category}
                  className="
                    bg-[#111]
                    border border-white/10
                    rounded-2xl
                    p-6
                    backdrop-blur-sm
                    transition-all
                    duration-300
                    hover:border-white/20
                    hover:scale-[1.02]
                  "
                >
                  <h3 className="text-xl font-bold mb-4 text-white">
                    {category}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="
                          px-3
                          py-1
                          rounded-full
                          bg-white/5
                          border
                          border-white/10
                          text-sm
                          text-[#D7E2EA]
                        "
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

{/* Tech Stack */}
<FadeIn y={30}>
  <div className="max-w-6xl w-full px-4">
    <h3 className="text-3xl font-bold text-center text-white mb-10">
      Tech Stack
    </h3>

    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
      {techStack.map((tech) => {
        const Icon = tech.icon;

        return (
          <div
            key={tech.name}
            className="
              bg-[#111]
              border border-white/10
              rounded-2xl
              p-6
              flex flex-col items-center
              gap-4
              transition-all duration-300
              hover:scale-105
              hover:border-white/30
              hover:shadow-[0_0_25px_rgba(255,255,255,0.1)]
            "
          >
            <Icon size={55} className="text-white" />
            <span className="text-[#D7E2EA] font-medium">
              {tech.name}
            </span>
          </div>
        );
      })}
    </div>
  </div>
</FadeIn>
{/* Education */}
<FadeIn y={30}>
  <div className="max-w-6xl w-full px-4">
    <h3 className="text-3xl font-bold text-center text-white mb-10">
      Education
    </h3>

    <div className="grid md:grid-cols-3 gap-6">

      {/* BTECH */}
      <div
        className="
          bg-[#111]
          border border-white/10
          rounded-3xl
          p-6
          transition-all duration-300
          hover:border-white/20
          hover:scale-[1.02]
        "
      >
        <span className="text-sm text-[#9CA3AF]">
          2024 – 2028
        </span>

        <h4 className="text-xl font-bold text-white mt-3 mb-3">
          B.Tech Artificial Intelligence
        </h4>

        <p className="text-[#D7E2EA]">
          GH Raisoni College of Engineering & Management, Nagpur
        </p>

        <p className="text-[#9CA3AF] mt-3">
          Currently Pursuing • Second Year
        </p>
      </div>

      {/* HSC */}
      <div
        className="
          bg-[#111]
          border border-white/10
          rounded-3xl
          p-6
          transition-all duration-300
          hover:border-white/20
          hover:scale-[1.02]
        "
      >
        <span className="text-sm text-[#9CA3AF]">
          2022 – 2024
        </span>

        <h4 className="text-xl font-bold text-white mt-3 mb-3">
          Higher Secondary (HSC)
        </h4>

        <p className="text-[#D7E2EA]">
          GH Raisoni Junior College, Nagpur
        </p>

        <p className="text-[#9CA3AF] mt-3">
          Percentage: 77.47%
        </p>
      </div>

      {/* SSC */}
      <div
        className="
          bg-[#111]
          border border-white/10
          rounded-3xl
          p-6
          transition-all duration-300
          hover:border-white/20
          hover:scale-[1.02]
        "
      >
        <span className="text-sm text-[#9CA3AF]">
          2009 – 2022
        </span>

        <h4 className="text-xl font-bold text-white mt-3 mb-3">
          Secondary School (10th)
        </h4>

        <p className="text-[#D7E2EA]">
          Bhartiya Krishna Vidya Vihar, Nagpur
        </p>

        <p className="text-[#9CA3AF] mt-3">
          Percentage: 83.4%
        </p>
      </div>

    </div>
  </div>
</FadeIn>
        </div>

        <ContactButton />
      </div>
    </section>
  );
}