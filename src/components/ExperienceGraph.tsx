// CategoryGraph.tsx
import React, { useState } from "react";

const rectWidth = 130;
const rectHeight = 45;

const categories = [
  "Research",
  "Projects",
  "Courses",
  "Self-Study (Book)",
  "Skills",
  "Non Academics",
];

const categoryColorMap: Record<string, string> = {
  Research: "#38cb82",  //#fecdd3      
  Projects: "#41dc8e",  //#fde68a       
  Courses: "#64e3a1",   //#fef9c3       
  "Self-Study (Book)": "#84eab3", //#D1FFBD
  Skills: "#aaf0c9", //#bfdbfe          
  "Non Academics": "#cbf5dd", //#ddd6fe 
};

type NodeType = {
  id: string;
  label: string;
  category?: string;
  type?: string;
  x: number;
  y: number;
};

const nodes: NodeType[] = [
  { id: "csds", label: "Computer Science", type: "hub", x: 300, y: 250 },
  { id: "lx", label: "Linguistics", type: "hub", x: 500, y: 100 },
  { id: "ph", label: "Philosophy", type: "hub", x: 700, y: 250 },
  { id: "ps", label: "Psychology", type: "hub", x: 400, y: 450 },
  { id: "ns", label: "Neuroscience", type: "hub", x: 600, y: 450 },
  { id: "slalab", label: "SLA Lab", category: "Research", x: 200, y: 200 },
  { id: "urod", label: "O’dam UROP", category: "Research", x: 300, y: 50 },
  { id: "reslife", label: "Resident Assistant", category: "Non Academics", x: 70, y: 560 },
  { id: "ml", label: "Principles of Machine Learning", category: "Courses", x: 100, y: 400 },
  { id: "cs460", label: "Introduction to Database System", category: "Courses", x: 100, y: 500 },
  { id: "cs332", label: "Theory of Computation", category: "Courses", x: 100, y: 300 },
  { id: "cs320", label: "Concepts of Programming Language", category: "Courses", x: 200, y: 450 },
  { id: "cl", label: "Computational Linguistics", category: "Courses", x: 300, y: 150 },
  { id: "lx390", label: "Cognitive Science and Language", category: "Courses", x: 400, y: 200 },
  { id: "ps101", label: "General Psychology", category: "Courses", x: 400, y: 550 },
  { id: "ph266", label: "Mind, Brain, and Self", category: "Courses", x: 800, y: 100 },
  { id: "neuro", label: "Neuroscience: exploring the brain", category: "Self-Study (Book)", x: 800, y: 500 },
];

const links: [string, string][] = [
  ["slalab", "csds"],
  ["urod", "csds"],
  ["urod", "lx"],
  ["slalab", "lx"],
  ["cl", "lx"],
  ["cl", "csds"],
  ["ml", "csds"],
  ["cs460", "csds"],
  ["cs332", "csds"],
  ["cs320", "csds"],
  ["lx390", "lx"],
  ["ps101", "ps"],
  ["ph266", "ph"],
  ["neuro", "ns"],
];

function wrapText(text: string, maxCharsPerLine: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    if ((currentLine + word).length <= maxCharsPerLine) {
      currentLine += (currentLine ? " " : "") + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}


export default function CategoryGraph() {
  const [visibleCategories, setVisibleCategories] = useState<string[]>([...categories]);

  const toggleCategory = (cat: string) => {
    setVisibleCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const filteredNodes = nodes.filter(
    (n) => !n.category || visibleCategories.includes(n.category)
  );

  const filteredLinks = links.filter(
    ([src, tgt]) =>
      filteredNodes.some((n) => n.id === src) &&
      filteredNodes.some((n) => n.id === tgt)
  );

  return (
    <div className="layout">
      <div className="button-panel">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => toggleCategory(cat)}
            className="category-button"
            style={{
              backgroundColor: visibleCategories.includes(cat)
                ? categoryColorMap[cat]
                : "#ddd",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

    <svg width="960" height="600" preserveAspectRatio="xMinYMin meet" className="graph-canvas">
        {filteredLinks.map(([from, to], i) => {
          const src = nodes.find((n) => n.id === from);
          const tgt = nodes.find((n) => n.id === to);
          if (!src || !tgt) return null;

          return (
            <line
              key={i}
              x1={src.x}
              y1={src.y}
              x2={tgt.x}
              y2={tgt.y}
              stroke="gray"
              strokeWidth={1.5}
            />
          );
        })}

        {filteredNodes.map((n) => {
          const maxCharsPerLine = Math.floor(rectWidth / 8); // Estimate chars per line
          const lines = wrapText(n.label, maxCharsPerLine);
          const lineHeight = 12;
          const totalHeight = lines.length * lineHeight;
        
          return (
          
          <g key={n.id}>
            <rect
              x={n.x - rectWidth / 2}
              y={n.y - rectHeight / 2}
              width={rectWidth}
              height={rectHeight}
              rx={6}
              ry={6}
              fill={n.category ? categoryColorMap[n.category] : "#198450"}
              stroke="black"
            />

            <text
                x={n.x}
                y={n.y - totalHeight / 2 + lineHeight}
                textAnchor="middle"
                fontSize="14"
                fill="black"
              >
                {lines.map((line, i) => (
                  <tspan key={i} x={n.x} dy={i === 0 ? 0 : lineHeight}>
                    {line}
                  </tspan>
                ))}
              </text>

          </g>
        )}
      )}
      </svg>
    </div>
  );
}
