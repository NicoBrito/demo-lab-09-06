import { useEffect, useRef, useState } from 'react'

const ATTENTION_EXAMPLE = {
  sentence: ['El', 'modelo', 'atiende', 'al', 'contexto', 'relevante'],
  connections: [
    [0, 2], [1, 2], [2, 4], [3, 4], [4, 5], [1, 5], [0, 5],
  ],
}

const COMPARISON_TABLE = [
  { arch: 'Encoder-only', model: 'BERT, RoBERTa', use: 'Clasificación, NER, QA extractivo', dir: 'Bidireccional' },
  { arch: 'Decoder-only', model: 'GPT-4, Claude, Llama', use: 'Generación de texto, chat, código', dir: 'Unidireccional' },
  { arch: 'Encoder-Decoder', model: 'T5, BART, mT5', use: 'Traducción, resumen, seq2seq', dir: 'Ambas' },
]

export default function LLMArchitecture() {
  const [hoveredWord, setHoveredWord] = useState(null)
  const [counterValue, setCounterValue] = useState(0)
  const counterRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0
          const end = 96
          const duration = 2000
          const step = (end / duration) * 16
          const timer = setInterval(() => {
            start = Math.min(start + step, end)
            setCounterValue(Math.round(start))
            if (start >= end) clearInterval(timer)
          }, 16)
        }
      },
      { threshold: 0.5 }
    )
    if (counterRef.current) observer.observe(counterRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="space-y-16">
      {/* Transformer diagram */}
      <div>
        <h2 className="text-3xl font-extrabold text-white mb-2">
          Arquitectura <span className="text-accent">Transformer</span>
        </h2>
        <p className="text-gray-400 mb-8">"Attention is All You Need" — Vaswani et al., 2017</p>

        <div className="rounded-2xl border border-white/10 bg-[#0D0D14] p-8 overflow-x-auto">
          <svg viewBox="0 0 700 120" className="w-full min-w-[500px]" aria-label="Diagrama del Transformer">
            {/* Stages */}
            {[
              { x: 20, label: 'Input', color: '#6b7280' },
              { x: 130, label: 'Tokenización', color: '#7C3AED' },
              { x: 250, label: 'Embedding', color: '#7C3AED' },
              { x: 360, label: 'Multi-Head\nAttention', color: '#06B6D4' },
              { x: 490, label: 'Feed\nForward', color: '#10b981' },
              { x: 600, label: 'Output', color: '#f59e0b' },
            ].map((stage, i, arr) => (
              <g key={i}>
                {/* Arrow */}
                {i < arr.length - 1 && (
                  <line
                    x1={stage.x + 70} y1={60}
                    x2={arr[i+1].x} y2={60}
                    stroke={stage.color}
                    strokeWidth="1.5"
                    strokeDasharray={i > 0 ? '6,3' : '0'}
                    opacity="0.5"
                    markerEnd="url(#arrow)"
                  />
                )}
                {/* Box */}
                <rect x={stage.x} y={30} width={70} height={60} rx={8}
                  fill={`${stage.color}20`}
                  stroke={stage.color}
                  strokeWidth="1"
                />
                <text x={stage.x + 35} y={stage.label.includes('\n') ? 56 : 64}
                  textAnchor="middle" fill={stage.color} fontSize="9" fontWeight="600">
                  {stage.label.split('\n').map((line, li) => (
                    <tspan key={li} x={stage.x + 35} dy={li === 0 ? 0 : 12}>{line}</tspan>
                  ))}
                </text>
              </g>
            ))}
            <defs>
              <marker id="arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 Z" fill="#7C3AED" opacity="0.6" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>

      {/* Attention interactive */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-2">Mecanismo de Atención</h3>
        <p className="text-gray-400 text-sm mb-6">
          Pasa el cursor sobre una palabra para ver sus conexiones de atención
        </p>
        <div className="rounded-2xl border border-accent/20 bg-accent/5 p-8">
          <div className="flex flex-wrap gap-3 justify-center mb-6">
            {ATTENTION_EXAMPLE.sentence.map((word, i) => {
              const isActive = hoveredWord !== null
              const isSource = hoveredWord === i
              const isConnected = hoveredWord !== null && ATTENTION_EXAMPLE.connections.some(
                ([a, b]) => (a === hoveredWord && b === i) || (b === hoveredWord && a === i)
              )
              return (
                <button
                  key={i}
                  onMouseEnter={() => setHoveredWord(i)}
                  onMouseLeave={() => setHoveredWord(null)}
                  className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200 cursor-default ${
                    isSource
                      ? 'bg-accent text-dark border-accent scale-110'
                      : isConnected
                      ? 'bg-primary/30 text-primary border-primary/50 scale-105'
                      : isActive
                      ? 'bg-white/5 text-gray-600 border-white/5'
                      : 'bg-white/10 text-white border-white/10 hover:border-accent/30'
                  }`}
                >
                  {word}
                </button>
              )
            })}
          </div>
          <p className="text-center text-xs text-gray-500">
            {hoveredWord !== null
              ? `"${ATTENTION_EXAMPLE.sentence[hoveredWord]}" atiende a las palabras en morado`
              : 'Hovea una palabra para ver su patrón de atención'
            }
          </p>
        </div>
      </div>

      {/* Comparison table */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Tipos de Arquitectura</h3>
        <div className="rounded-xl border border-white/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="text-left px-4 py-3 text-gray-400 font-semibold">Arquitectura</th>
                <th className="text-left px-4 py-3 text-gray-400 font-semibold">Modelos</th>
                <th className="text-left px-4 py-3 text-gray-400 font-semibold hidden md:table-cell">Dirección</th>
                <th className="text-left px-4 py-3 text-gray-400 font-semibold hidden lg:table-cell">Casos de uso</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_TABLE.map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-4">
                    <span className="font-semibold text-white">{row.arch}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="font-mono text-xs text-primary">{row.model}</span>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      row.dir === 'Bidireccional'
                        ? 'bg-accent/20 text-accent'
                        : row.dir === 'Unidireccional'
                        ? 'bg-primary/20 text-primary'
                        : 'bg-green-500/20 text-green-400'
                    }`}>
                      {row.dir}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-gray-400 hidden lg:table-cell">{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Counter stat */}
      <div ref={counterRef} className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-accent/5 p-8 text-center">
        <div className="text-7xl font-extrabold text-white mb-2" style={{ fontVariantNumeric: 'tabular-nums' }}>
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            ~{counterValue}
          </span>
        </div>
        <p className="text-gray-400 text-lg">
          capas de atención en <span className="text-white font-semibold">GPT-4</span>
        </p>
        <p className="text-gray-600 text-sm mt-2">
          Cada capa aprende diferentes tipos de relaciones entre tokens
        </p>
      </div>
    </div>
  )
}
