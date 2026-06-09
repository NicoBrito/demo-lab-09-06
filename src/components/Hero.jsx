import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'

const STATS = [
  { value: '175B+', label: 'Parámetros GPT-3' },
  { value: '1.8T', label: 'Parámetros GPT-4 est.' },
  { value: '100T', label: 'Tokens de entrenamiento' },
  { value: '~$100M', label: 'Costo de entrenamiento' },
]

// 20 nodos con posiciones fijas para la red neuronal
const NODES = [
  { cx: 50, cy: 80 }, { cx: 150, cy: 40 }, { cx: 250, cy: 100 },
  { cx: 350, cy: 50 }, { cx: 450, cy: 90 }, { cx: 550, cy: 30 },
  { cx: 650, cy: 110 }, { cx: 750, cy: 60 }, { cx: 820, cy: 120 },
  { cx: 100, cy: 160 }, { cx: 200, cy: 200 }, { cx: 320, cy: 170 },
  { cx: 420, cy: 210 }, { cx: 520, cy: 155 }, { cx: 620, cy: 200 },
  { cx: 720, cy: 160 }, { cx: 780, cy: 200 }, { cx: 880, cy: 90 },
  { cx: 920, cy: 170 }, { cx: 960, cy: 50 },
]

// Conexiones entre nodos (índices)
const CONNECTIONS = [
  [0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],
  [0,9],[1,10],[2,11],[3,12],[4,13],[5,14],[6,15],[7,16],[8,18],
  [9,10],[10,11],[11,12],[12,13],[13,14],[14,15],[15,16],[16,17],
  [17,18],[18,19],[1,9],[3,11],[5,13],[7,15],[8,17],[9,2],[10,3],
]

export default function Hero() {
  const scrollToTabs = () => {
    document.getElementById('tabs-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark to-dark/95 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Neural network SVG */}
      <div className="absolute inset-0 opacity-60">
        <svg
          viewBox="0 0 1000 280"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full"
          aria-hidden="true"
        >
          {/* Connection lines */}
          {CONNECTIONS.map(([a, b], i) => (
            <line
              key={i}
              x1={NODES[a].cx} y1={NODES[a].cy}
              x2={NODES[b].cx} y2={NODES[b].cy}
              stroke="#7C3AED"
              strokeWidth="0.8"
              className="line-pulse"
              style={{ animationDelay: `${(i * 0.15) % 3}s` }}
            />
          ))}
          {/* Nodes */}
          {NODES.map((node, i) => (
            <circle
              key={i}
              cx={node.cx}
              cy={node.cy}
              r="4"
              fill={i % 3 === 0 ? '#06B6D4' : '#7C3AED'}
              className="node-pulse"
              style={{ animationDelay: `${(i * 0.2) % 3}s` }}
            />
          ))}
          {/* Glow effect for some nodes */}
          {NODES.filter((_, i) => i % 4 === 0).map((node, i) => (
            <circle
              key={`glow-${i}`}
              cx={node.cx}
              cy={node.cy}
              r="12"
              fill="none"
              stroke="#7C3AED"
              strokeWidth="0.5"
              opacity="0.2"
              className="node-pulse"
              style={{ animationDelay: `${(i * 0.3) % 3}s` }}
            />
          ))}
        </svg>
      </div>

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(10,10,15,0.1) 0%, rgba(10,10,15,0.85) 70%, #0A0A0F 100%)'
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-float-up">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-8 tracking-wide uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Inteligencia Artificial · Data Science · Big Data
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6">
          La inteligencia que
          <br />
          <span className="bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent">
            procesa el mundo
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Los LLMs no son solo chatbots. Son el motor que transforma{' '}
          <span className="text-white font-medium">billones de datos</span> en{' '}
          <span className="text-accent font-medium">conocimiento accionable</span>.
        </p>

        {/* CTA */}
        <button
          onClick={scrollToTabs}
          className="group inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 mb-16"
        >
          Explorar las capacidades
          <ChevronDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
        </button>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="px-4 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <div className="text-2xl font-extrabold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <ChevronDown size={20} className="text-gray-400" />
      </div>
    </section>
  )
}
