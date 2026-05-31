import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import LiveProjectButton from "./LiveProjectButton";

interface Props {
  project: any;
  index: number;
  total: number;
}

export default function ProjectCard({
  project,
  index,
  total,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start center"],
  });

  const targetScale =
    1 - (total - 1 - index) * 0.03;

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, targetScale]
  );

  return (
    <div
      ref={ref}
      className="sticky top-24 md:top-32 h-[85vh]"
      style={{
        marginTop: `${index * 28}px`,
      }}
    >
      <motion.div
        style={{ scale }}
        className="
        h-full
        bg-[#0C0C0C]
        border-2
        border-[#D7E2EA]
        rounded-[40px]
        sm:rounded-[50px]
        md:rounded-[60px]
        p-4
        sm:p-6
        md:p-8
        "
      >
        <div className="flex justify-between items-start mb-8">
          <div className="flex gap-6 items-start">
            <div
              className="font-black leading-none"
              style={{
                fontSize:
                  "clamp(3rem,10vw,140px)",
              }}
            >
              {project.number}
            </div>

            <div>
              <p className="uppercase text-sm opacity-60">
                {project.category}
              </p>

              <h3 className="text-2xl md:text-4xl font-bold">
                {project.title}
              </h3>
            </div>
          </div>

          <LiveProjectButton />
        </div>

        <div className="grid grid-cols-5 gap-4 h-[70%]">
          <div className="col-span-2 flex flex-col gap-4">
            <img
              src={project.images[0]}
              className="
              h-[230px]
              object-cover
              rounded-[40px]
              w-full
              "
            />

            <img
              src={project.images[1]}
              className="
              flex-1
              object-cover
              rounded-[40px]
              w-full
              "
            />
          </div>

          <div className="col-span-3">
            <img
              src={project.images[2]}
              className="
              h-full
              object-cover
              rounded-[40px]
              w-full
              "
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}