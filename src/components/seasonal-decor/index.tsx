import React, {useEffect, useMemo} from "react";
import {ACTIVE_SEASON} from "@/constants/season";

const FLAKE_COUNT = 28;

// Deterministic pseudo-random so server and client markup match.
const seeded = (i: number, salt: number) => {
    const x = Math.sin(i * 9301 + salt * 49297) * 233280;
    return x - Math.floor(x);
};

const SeasonalDecor = () => {
    const flakes = useMemo(() => Array.from({length: FLAKE_COUNT}, (_, i) => ({
        left: `${(seeded(i, 1) * 100).toFixed(2)}%`,
        size: `${(4 + seeded(i, 2) * 6).toFixed(1)}px`,
        duration: `${(14 + seeded(i, 3) * 16).toFixed(1)}s`,
        delay: `-${(seeded(i, 4) * 30).toFixed(1)}s`,
        drift: `${(-30 + seeded(i, 5) * 60).toFixed(0)}px`,
        opacity: (0.35 + seeded(i, 6) * 0.45).toFixed(2),
    })), []);

    // Also tag <html> so portals (modals, dropdowns) rendered outside the
    // layout get the same seasonal colours.
    useEffect(() => {
        if (!ACTIVE_SEASON) return;
        const cls = `theme-${ACTIVE_SEASON}`;
        document.documentElement.classList.add(cls);
        return () => document.documentElement.classList.remove(cls);
    }, []);

    if (ACTIVE_SEASON !== 'christmas') return null;

    return (
        <div className="xmas-snow" aria-hidden="true">
            {flakes.map((f, i) => (
                <span
                    key={i}
                    style={{
                        left: f.left,
                        width: f.size,
                        height: f.size,
                        opacity: Number(f.opacity),
                        animationDuration: f.duration,
                        animationDelay: f.delay,
                        ['--drift' as string]: f.drift,
                    }}
                />
            ))}
        </div>
    );
};

export default SeasonalDecor;
