import { FaTiktok } from "react-icons/fa";

function Tiktok() {
  return (
    <a
      href="https://tiktok.com"
      aria-label="Tiktok"
      target="_blank"
      rel="noreferrer"
      className="border border-slate-500 p-2 rounded-full"
    >
      <FaTiktok />
    </a>
  );
}

export default Tiktok;
