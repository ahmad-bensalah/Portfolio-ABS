import { usePortfolio } from "../context/PortfolioContext";

const GlobalBackground = () => {
  const { theme } = usePortfolio();
  const isLight = theme === "light";

  return (
    <div
      className={`fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-500 ${
        isLight ? "bg-[#f4ebe0]" : "bg-[#0b0c11]"
      }`}
    >
      {/* Technical Grid Overlay */}
      <div 
        className={`absolute inset-0 transition-opacity duration-500 ${isLight ? "opacity-[0.06]" : "opacity-[0.035]"}`} 
        style={{ 
          backgroundImage: `linear-gradient(to right, ${isLight ? "#46413b" : "#ffffff"} 1px, transparent 1px), linear-gradient(to bottom, ${isLight ? "#46413b" : "#ffffff"} 1px, transparent 1px)`,
          backgroundSize: '24px 24px' 
        }} 
      />
      
    </div>
  );
};

export default GlobalBackground;
