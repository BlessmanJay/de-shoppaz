import { FaInstagram } from "react-icons/fa";

function Instagram() {
  return (
    <a
      href="https://instagram.com"
      aria-label="Instagram"
      target="_blank"
      rel="noreferrer"
      className="border border-slate-500 bg-p p-2 rounded-full"
    >
      <FaInstagram />
    </a>
  );
}

export default Instagram;
