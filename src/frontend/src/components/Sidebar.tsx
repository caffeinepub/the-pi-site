import {
  BarChart2,
  BookOpen,
  Calendar,
  Cpu,
  Gamepad2,
  Moon,
  Music,
  Palette,
  Search,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";

interface NavLink {
  id: string;
  label: string;
  icon?: string;
}

interface SidebarProps {
  navLinks: NavLink[];
  activeSection: string;
  onSectionChange: (id: string) => void;
  onClose: () => void;
}

const icons: Record<string, React.ReactNode> = {
  about: <BookOpen size={16} />,
  piday: <Calendar size={16} />,
  raspberry: <Cpu size={16} />,
  art: <Palette size={16} />,
  symphony: <Music size={16} />,
  explorer: <Search size={16} />,
  montecarlo: <BarChart2 size={16} />,
  games: <Gamepad2 size={16} />,
};

export default function Sidebar({
  navLinks,
  activeSection,
  onSectionChange,
}: SidebarProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col h-full pb-6">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <span className="text-2xl font-black text-primary leading-none">
              π
            </span>
          </div>
          <div>
            <div className="text-white font-bold text-base leading-tight">
              The Pi Site
            </div>
            <div className="text-white/40 text-xs">
              Celebrating all things π
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <div className="text-white/30 text-xs font-semibold uppercase tracking-widest px-3 mb-3">
          Navigation
        </div>
        <ul className="space-y-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  data-ocid={`nav.${link.id}.link`}
                  onClick={() => onSectionChange(link.id)}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                    transition-all duration-150 group relative
                    ${
                      isActive
                        ? "bg-white/10 text-white border-l-2 border-primary pl-[10px]"
                        : "text-white/60 hover:text-white hover:bg-white/8 border-l-2 border-transparent pl-[10px]"
                    }
                  `}
                >
                  <span
                    className={`transition-colors ${
                      isActive
                        ? "text-primary"
                        : "text-white/40 group-hover:text-white/70"
                    }`}
                  >
                    {icons[link.id]}
                  </span>
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Pi digits decoration */}
      <div className="px-4 mt-2">
        <div className="rounded-lg p-3 bg-white/4 border border-sidebar-border">
          <div className="text-primary text-xs font-mono font-bold mb-1">
            π = 3.14159...
          </div>
          <div className="text-white/25 text-[10px] font-mono leading-relaxed break-all">
            26535 89793 23846 26433 83279 50288 41971 69399 37510 58209
          </div>
        </div>
      </div>

      {/* Dark mode toggle */}
      <div className="px-4 mt-3">
        <button
          type="button"
          data-ocid="sidebar.theme_toggle"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-white/6 border border-sidebar-border hover:bg-white/10 transition-all text-white/60 hover:text-white text-sm"
          aria-label="Toggle dark/light mode"
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>
    </div>
  );
}
