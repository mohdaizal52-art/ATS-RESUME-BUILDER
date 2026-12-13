import PropTypes from "prop-types";

const GradientButton = ({ children, className = "", ...rest }) => {
  return (
    <button
      {...rest}
      className={`px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-emerald-500 via-sky-500 to-indigo-500 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
};

GradientButton.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string
};

export default GradientButton;
