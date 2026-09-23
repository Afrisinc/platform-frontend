import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

const options = [
  { value: "light" as const, icon: Sun, label: "Light" },
  { value: "dark" as const, icon: Moon, label: "Dark" },
  { value: "system" as const, icon: Monitor, label: "System" },
];

interface ThemeToggleProps {
  size?: "default" | "touch";
}

export function ThemeToggle({ size = "default" }: Readonly<ThemeToggleProps>) {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center bg-secondary rounded-lg p-0.5">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => setTheme(opt.value)}
          className={cn(
            "rounded-md transition-all duration-200",
            size === "touch" ? "p-2.5 md:p-1.5" : "p-1.5",
            theme === opt.value
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
          title={opt.label}
          aria-label={`${opt.label} theme`}
          aria-pressed={theme === opt.value}
        >
          <opt.icon className="h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}
