import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="
      bg-[#0C0C0C]
      rounded-t-[40px]
      sm:rounded-t-[50px]
      md:rounded-t-[60px]
      -mt-10
      sm:-mt-12
      md:-mt-14
      relative
      z-10
      px-5
      sm:px-8
      md:px-10
      py-24
      "
    >
      <h2
        className="
        hero-heading
        text-center
        font-black
        uppercase
        tracking-tight
        mb-20
        "
        style={{
          fontSize: "clamp(3rem,12vw,160px)",
        }}
      >
        Project
      </h2>

      <div className="max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            total={projects.length}
          />
        ))}
      </div>
    </section>
  );
}