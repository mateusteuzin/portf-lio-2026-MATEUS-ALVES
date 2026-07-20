"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const patterns = ["Rede", "Fluxo", "Grade", "Espiral"] as const;

function seededRandom(seed: number) {
  let value = seed % 2147483647;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

const gridRandom = seededRandom(2026);
const gridPaths = Array.from({ length: 20 * 12 }, (_, index) => {
  const x = index % 20;
  const y = Math.floor(index / 20);
  const visible = gridRandom() > 0.7;
  return {
    id: `grid-${x}-${y}`,
    d: `M${x * 40},${y * 40}h40v40h-40Z`,
    delay: gridRandom() * 5,
    visible,
  };
}).filter((path) => path.visible);

const nodeRandom = seededRandom(31415);
const neuralNodes = Array.from({ length: 38 }, (_, index) => ({
  id: `node-${index}`,
  x: nodeRandom() * 800,
  y: nodeRandom() * 600,
}));

const connectionRandom = seededRandom(27182);
const neuralConnections = neuralNodes.flatMap((node, index) =>
  neuralNodes.slice(index + 1).flatMap((target) => {
    const distance = Math.hypot(node.x - target.x, node.y - target.y);
    if (distance >= 150 || connectionRandom() <= 0.55) return [];
    return [{
      id: `connection-${node.id}-${target.id}`,
      d: `M${node.x},${node.y}L${target.x},${target.y}`,
      delay: connectionRandom() * 8,
    }];
  }),
);

const flowPaths = Array.from({ length: 9 }, (_, index) => {
  const y = 130 + index * 68;
  const amplitude = 42 + index * 8;
  return {
    id: `flow-${index}`,
    d: `M-100,${y}Q200,${y - amplitude} 500,${y}T900,${y}`,
    delay: index * 0.65,
    opacity: 0.18 + index * 0.035,
  };
});

const spiralPaths = Array.from({ length: 5 }, (_, index) => {
  const centerX = 175 + (index % 3) * 225;
  const centerY = index < 3 ? 210 : 440;
  const radius = 70 + index * 12;
  const turns = 2.5 + index * 0.35;
  let path = `M${centerX + radius},${centerY}`;

  for (let angle = 12; angle <= turns * 360; angle += 12) {
    const radians = (angle * Math.PI) / 180;
    const currentRadius = radius * (1 - angle / (turns * 360));
    path += `L${centerX + currentRadius * Math.cos(radians)},${centerY + currentRadius * Math.sin(radians)}`;
  }

  return { id: `spiral-${index}`, d: path, delay: index * 0.9 };
});

function NeuralPaths({ compact }: { compact: boolean }) {
  const nodes = compact ? neuralNodes.slice(0, 20) : neuralNodes;
  const connections = compact
    ? neuralConnections.filter((connection) =>
        nodes.some((node) => connection.id.includes(node.id)),
      ).slice(0, 22)
    : neuralConnections;

  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
      {connections.map((connection) => (
        <motion.path
          key={connection.id}
          d={connection.d}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0, 0.72, 0] }}
          transition={{
            duration: 6,
            delay: connection.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {nodes.map((node, index) => (
        <motion.circle
          key={node.id}
          cx={node.x}
          cy={node.y}
          r={index % 5 === 0 ? 3 : 2}
          fill="currentColor"
          animate={{ opacity: [0.25, 0.9, 0.25], scale: [0.8, 1.3, 0.8] }}
          transition={{
            duration: 3.8 + (index % 4),
            delay: index * 0.08,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

function FlowPaths({ compact }: { compact: boolean }) {
  const paths = compact ? flowPaths.slice(0, 6) : flowPaths;
  return (
    <svg viewBox="0 0 800 740" preserveAspectRatio="xMidYMid slice">
      {paths.map((path, index) => (
        <motion.path
          key={path.id}
          d={path.d}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth={1 + index * 0.22}
          initial={{ pathLength: 0 }}
          animate={{
            pathLength: [0, 1, 0.82, 0],
            opacity: [0, path.opacity, path.opacity * 0.7, 0],
          }}
          transition={{
            duration: 13,
            delay: path.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

function GeometricPaths({ compact }: { compact: boolean }) {
  const paths = compact ? gridPaths.slice(0, 28) : gridPaths;
  return (
    <svg viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice">
      {paths.map((path) => (
        <motion.path
          key={path.id}
          d={path.d}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: [0, 1, 0],
            opacity: [0, 0.58, 0],
            scale: [1, 1.035, 1],
          }}
          transition={{
            duration: 8,
            delay: path.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

function SpiralPaths({ compact }: { compact: boolean }) {
  const paths = compact ? spiralPaths.slice(0, 2) : spiralPaths;
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
      {paths.map((spiral) => (
        <motion.path
          key={spiral.id}
          d={spiral.d}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.35"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 0], rotate: [0, 360] }}
          transition={{
            pathLength: {
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            },
            rotate: { duration: 24, repeat: Infinity, ease: "linear" },
            delay: spiral.delay,
          }}
        />
      ))}
    </svg>
  );
}

export default function ModernBackgroundPaths() {
  const [currentPattern, setCurrentPattern] = useState(0);
  const [compact, setCompact] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const media = window.matchMedia("(max-width: 700px)");
    const updateCompact = () => setCompact(media.matches);
    updateCompact();
    media.addEventListener("change", updateCompact);
    return () => media.removeEventListener("change", updateCompact);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setCurrentPattern((current) => (current + 1) % patterns.length);
    }, 12000);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const renderedPattern = reducedMotion ? (
    <NeuralPaths compact />
  ) : currentPattern === 0 ? (
    <NeuralPaths compact={compact} />
  ) : currentPattern === 1 ? (
    <FlowPaths compact={compact} />
  ) : currentPattern === 2 ? (
    <GeometricPaths compact={compact} />
  ) : (
    <SpiralPaths compact={compact} />
  );

  return (
    <div className="modern-background-shell">
      <div className="modern-background-paths" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className="modern-pattern-stage"
            key={reducedMotion ? "reduced" : currentPattern}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 1.2 }}
          >
            {renderedPattern}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pattern-switcher" aria-label="Escolher animação de fundo">
        {patterns.map((pattern, index) => (
          <Button
            className={index === currentPattern ? "is-active" : ""}
            key={pattern}
            variant="ghost"
            size="icon"
            type="button"
            aria-label={`Mostrar padrão ${pattern}`}
            aria-pressed={index === currentPattern}
            onClick={() => setCurrentPattern(index)}
          >
            {index + 1}
          </Button>
        ))}
      </div>
    </div>
  );
}
