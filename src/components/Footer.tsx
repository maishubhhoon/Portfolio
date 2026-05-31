import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <p className="text-[#D7E2EA]/70 text-sm text-center md:text-left">
          © {new Date().getFullYear()} Shubham Dhoke. All Rights Reserved.
        </p>

        <div className="flex items-center gap-6">
          
          <a
            href="https://github.com/maishubhhoon"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-[#D7E2EA] hover:scale-110 transition duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/shubham-dhoke-764051375/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-[#D7E2EA] hover:scale-110 transition duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://www.instagram.com/maishubhhoon/?__pwa=1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-[#D7E2EA] hover:scale-110 transition duration-300"
          >
            <FaInstagram />
          </a>

        </div>
      </div>
    </footer>
  );
}