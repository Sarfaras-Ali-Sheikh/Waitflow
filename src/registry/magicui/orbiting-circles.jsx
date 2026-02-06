import React from "react";

export function OrbitingCircles({
    className,
    children,
    reverse,
    duration = 20,
    delay = 10,
    radius = 50,
    path = true,
    iconSize = 30,
    speed = 1,
}) {
    const adjustedDuration = duration / speed;

    // Calculate delay offsets if there are multiple children
    const childrenArray = React.Children.toArray(children);

    return (
        <>
            {path && (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 size-full"
                >
                    <circle
                        className="stroke-white/10"
                        cx="50%"
                        cy="50%"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1"
                    />
                </svg>
            )}

            {childrenArray.map((child, index) => {
                // Space children out evenly if they are on the same circle
                const offsetDelay = (index * (adjustedDuration / childrenArray.length));

                return (
                    <div
                        key={index}
                        style={{
                            "--duration": adjustedDuration,
                            "--radius": radius,
                            "--delay": -(delay + offsetDelay),
                            animationDelay: `calc(var(--delay) * 1s)`,
                            animationDirection: reverse ? 'reverse' : 'normal',
                        }}
                        className={`absolute flex size-full items-center justify-center animate-orbit ${className || ""}`}
                    >
                        <div style={{ width: iconSize, height: iconSize, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {child}
                        </div>
                    </div>
                );
            })}
        </>
    );
}
