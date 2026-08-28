export const Badge = ({ variant = "default", className = "", children }) => {
  const baseStyles = "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium";
  const variants = {
    default: "bg-[#0FA4AF]/20 text-[#003135]",
    outline: "border border-[#0FA4AF] text-[#0FA4AF] bg-transparent",
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
