import type { Project } from "./data";

const cube = (x: number, y: number, k: string) => (
  <g key={k} transform={`translate(${x} ${y})`} stroke="#000" strokeLinejoin="round">
    <path d="M0-16 18-6 0 4-18-6Z" fill="#fff" />
    <path d="M-18-6 0 4V24L-18 14Z" fill="#ddd" />
    <path d="M18-6 0 4V24L18 14Z" fill="#000" />
  </g>
);
const spots = [[150,28],[122,43],[178,43],[94,60],[206,60],[150,62],[94,92],[206,92],[126,80],[174,80],[150,96],[122,108],[178,108],[150,124]];

const wave = (i: number, j: number) => {
  const x = i * 9 + j * 3 - 20;
  const y = 40 + j * 5 + Math.sin(i / 4 + j / 7) * 22 + Math.sin(i / 9 - j / 4) * 12;
  return `${x},${y}`;
};
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export default function Art({ kind }: { kind: Project["art"] }) {
  return (
    <svg viewBox="0 0 300 160" aria-hidden="true" fill="none">
      {kind === "cubes" && [...spots].sort((a, b) => a[1] - b[1]).map(([x, y], i) => cube(x, y + 6, String(i)))}
      {kind === "wave" && <g stroke="#000" strokeWidth=".6">
        {range(17).map(j => <polyline key={"r" + j} points={range(36).map(i => wave(i, j)).join(" ")} />)}
        {range(36).map(i => <polyline key={"c" + i} points={range(17).map(j => wave(i, j)).join(" ")} />)}
      </g>}
      {kind === "plan" && <g stroke="#000" strokeWidth=".8">
        <path d="M10 20H290V140H10ZM90 20V95H10M90 60H170V140M170 45H290M225 45V140M110 75h40v45h-40zM30 110h40v30M240 60h35v25h-35z" />
        <circle cx="130" cy="40" r="12" /><path d="M10 10H290M10 150H290M300 20V140" strokeDasharray="4 3" />
      </g>}
      {kind === "grid" && <g stroke="#000">
        {range(40).map(i => <rect key={i} x={30 + (i % 10) * 25} y={25 + Math.floor(i / 10) * 29} width="18" height="20" fill={(i * 7) % 11 < 3 ? "#000" : "#fff"} />)}
      </g>}
    </svg>
  );
}
