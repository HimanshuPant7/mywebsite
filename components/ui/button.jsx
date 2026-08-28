export const Button = ({ 
  children, 
  variant = "default", 
  size = "md", 
  className = "", 
  ...props 
}) => {
  const baseStyles = "font-medium rounded-lg transition-all duration-300 inline-flex items-center justify-center cursor-pointer";
  
  const variants = {
    default: "bg-[#003135] text-white hover:bg-[#024950]",
    outline: "border border-[#003135] text-[#003135] hover:bg-[#003135]/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
