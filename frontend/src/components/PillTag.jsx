import PropTypes from "prop-types";

const PillTag = ({ children, color = "emerald" }) => {
  const colors = {
    emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    sky: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    fuchsia: "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20",
    slate: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    rose: "bg-rose-500/10 text-rose-400 border-rose-500/20"
  };

  const colorClass = colors[color] || colors.emerald;

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${colorClass}`}>
      {children}
    </span>
  );
};

PillTag.propTypes = {
  children: PropTypes.node.isRequired,
  color: PropTypes.string
};

export default PillTag;
