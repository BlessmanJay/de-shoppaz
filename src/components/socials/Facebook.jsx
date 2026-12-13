import { FaFacebook } from "react-icons/fa";

function Facebook() {
  return (
    <a
      href="https://facebook.com/"
      aria-label="Facebook"
      target="_blank"
      rel="noreferrer"
      className="border border-slate-500 p-2 rounded-full"
    >
      {/* bg-blue-700 */}
      <FaFacebook />
    </a>
  );
}

export default Facebook;
