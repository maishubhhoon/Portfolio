export default function ContactButton() {
  return (
    <button
      className="
      relative
      rounded-full
      text-white
      uppercase
      tracking-[0.25em]
      font-medium
      text-xs
      sm:text-sm
      md:text-base
      px-8 py-3
      sm:px-10 sm:py-3.5
      md:px-12 md:py-4
      transition-transform
      duration-300
      hover:scale-[1.03]
      active:scale-95
      "
      style={{
        background:
          "linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)",
        boxShadow:
          "0px 4px 4px rgba(181,1,167,0.25), inset 4px 4px 12px #7721B1",
        outline: "2px solid white",
        outlineOffset: "-3px",
      }}
    >
      Contact Me
    </button>
  );
}