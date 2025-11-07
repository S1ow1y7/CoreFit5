"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function ElegantShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-primary/[0.12]",
}: {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
}) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: -150,
                rotate: rotate - 15,
            }}
            animate={{
                opacity: 1,
                y: 0,
                rotate: rotate,
            }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
                opacity: { duration: 1.2 },
            }}
            className={cn("absolute", className)}
        >
            <motion.div
                animate={{
                    y: [0, 20, 0],
                    rotate: [0, 2, 0],
                }}
                transition={{
                    duration: 8,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: delay * 0.5,
                }}
                style={{
                    width,
                    height,
                }}
                className="relative"
            >
                <div
                    className={cn(
                        "absolute inset-0 rounded-full",
                        "bg-gradient-to-r to-transparent",
                        gradient,
                        "backdrop-blur-[3px] border-2 border-primary/[0.25]",
                        "shadow-[0_12px_40px_0_rgba(0,0,0,0.15)]",
                        "after:absolute after:inset-0 after:rounded-full",
                        "after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.3),transparent_70%)]",
                        "before:absolute before:inset-0 before:rounded-full",
                        "before:bg-[conic-gradient(from_0deg,rgba(255,255,255,0.1),transparent,rgba(255,255,255,0.1))]",
                        "hover:shadow-[0_16px_50px_0_rgba(0,0,0,0.2)]",
                        "transition-all duration-1000"
                    )}
                />
                {/* Дополнительный слой для блеска */}
                <div
                    className={cn(
                        "absolute inset-0 rounded-full",
                        "bg-gradient-to-br from-white/[0.2] via-transparent to-transparent",
                        "animate-pulse"
                    )}
                    style={{
                        animationDelay: `${delay * 0.3}s`,
                        animationDuration: '3s'
                    }}
                />
            </motion.div>
        </motion.div>
    );
}

function HeroGeometric() {
    return (
        <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-background via-card to-secondary">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.05] via-transparent to-accent/[0.05] blur-3xl" />

            <div className="absolute inset-0 overflow-hidden">
                <ElegantShape
                    delay={0.3}
                    width={600}
                    height={140}
                    rotate={12}
                    gradient="from-primary/[0.25]"
                    className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
                />

                <ElegantShape
                    delay={0.5}
                    width={500}
                    height={120}
                    rotate={-15}
                    gradient="from-accent/[0.25]"
                    className="right-[-15%] md:right-[-10%] top-[70%] md:top-[75%]"
                />

                <ElegantShape
                    delay={0.4}
                    width={300}
                    height={80}
                    rotate={-8}
                    gradient="from-secondary/[0.25]"
                    className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
                />

                <ElegantShape
                    delay={0.6}
                    width={200}
                    height={60}
                    rotate={20}
                    gradient="from-primary/[0.25]"
                    className="right-[5%] md:right-[10%] top-[10%] md:top-[15%]"
                />

                <ElegantShape
                    delay={0.7}
                    width={150}
                    height={40}
                    rotate={-25}
                    gradient="from-accent/[0.25]"
                    className="left-[20%] md:left-[25%] top-[5%] md:top-[10%]"
                />

                {/* Additional shapes for extended right side */}
                <ElegantShape
                    delay={0.8}
                    width={400}
                    height={100}
                    rotate={30}
                    gradient="from-primary/[0.15]"
                    className="right-[-20%] md:right-[-15%] top-[40%] md:top-[45%]"
                />

                <ElegantShape
                    delay={0.9}
                    width={250}
                    height={70}
                    rotate={-10}
                    gradient="from-accent/[0.15]"
                    className="right-[-25%] md:right-[-20%] top-[80%] md:top-[85%]"
                />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/60 pointer-events-none" />
        </div>
    );
}

export { HeroGeometric }


