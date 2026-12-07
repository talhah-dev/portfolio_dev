"use client";

import { useSyncExternalStore } from "react";
import { GitHubCalendar } from "react-github-calendar";
import "react-github-calendar/tooltips.css";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

export default function GithubSection() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const colorScheme = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <div className="border bg-card border-border rounded-xl p-4 sm:p-5 overflow-x-auto [&_.react-activity-calendar__scroll-container]:[scrollbar-width:none] [&_.react-activity-calendar__scroll-container::-webkit-scrollbar]:hidden">
      {mounted ? (
        <GitHubCalendar
          username="talhah-dev"
          colorScheme={colorScheme}
          blockSize={8}
          blockMargin={3}
          fontSize={12}
        />
      ) : (
        <div className="h-[132px] w-full animate-pulse rounded-lg bg-muted/50" />
      )}
    </div>
  );
}
