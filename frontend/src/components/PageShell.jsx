import PropTypes from "prop-types";

const PageShell = ({ title, subtitle, actions, children }) => {
  return (
    <div className="min-h-screen page-bg">
      <div className="max-w-6xl mx-auto px-4 lg:px-6 py-6 lg:py-8 space-y-6">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 border border-slate-700/80 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] text-slate-300">
                AI Resume Builder · <span className="text-emerald-300">Pro</span> workspace
              </span>
            </div>
            {title && (
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-50">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-sm text-slate-300 max-w-xl">
                {subtitle}
              </p>
            )}
          </div>
          {actions && <div className="flex flex-wrap gap-2 justify-end">{actions}</div>}
        </div>

        {/* Content */}
        {children}
      </div>
    </div>
  );
};

PageShell.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  actions: PropTypes.node,
  children: PropTypes.node
};

export default PageShell;
