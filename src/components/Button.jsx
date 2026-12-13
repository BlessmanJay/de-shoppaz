function Button({ className, children, onClick, onClose, type, disabled }) {
  return (
    <button
      type={type}
      onClick={onClick}
      onClose={onClose}
      disabled={disabled}
      className={`mt-8 rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700 cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
