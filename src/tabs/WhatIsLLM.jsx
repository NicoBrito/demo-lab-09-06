import { useEffect, useRef } from 'react'
import { Brain, Database, Users } from 'lucide-react'

const TIMELINE = [
  { year: '2018', name: 'GPT-1', desc: 'Primer modelo generativo de OpenAI, 117M parámetros' },
  { year: '2018', name: 'BERT', desc: 'Google revoluciona el NLP con atención bidireccional' },
  { year: '2019', name: 'GPT-2', desc: '1.5B parámetros, generación de texto tan buena que la consideraron peligrosa' },
  { year: '2020', name: 'GPT-3', desc: '175B parámetros, el salto que cambió la industria' },
  { year: '2022', name: 'PaLM', desc: 'Google escala a 540B parámetros con cadena de pensamiento' },
  { year: '2022', name: 'ChatGPT', desc: 'Los LLMs llegan al gran público, 100M usuarios en 2 meses' },
  { year: '2023', name: 'GPT-4', desc: 'Multimodal, ~1.8T parámetros estimados, nivel humano en benchmarks' },
  { year: '2024', name: 'Llama 3', desc: 'Meta democratiza los LLMs con modelos open-source de alta calidad' },
  { year: '2024', name: 'Claude 3.5', desc: 'Anthropic lidera en razonamiento, seguridad y coding' },
]

const LEARNING_CARDS = [
  {
    icon: Database,
    title: 'Pre-training',
    desc: 'El modelo lee cientos de miles de millones de tokens de texto. Aprende gramática, hechos, lógica y relaciones semánticas mediante predicción del siguiente token.',
    color: 'primary',
  },
  {
    icon: Brain,
    title: 'Fine-tuning',
    desc: 'Con un dataset más pequeño y específico, el modelo se especializa en una tarea: seguir instrucciones, responder preguntas médicas, o escribir código.',
    color: 'accent',
  },
  {
    icon: Users,
    title: 'RLHF',
    desc: 'Reinforcement Learning from Human Feedback. Evaluadores humanos califican respuestas y el modelo aprende a generar outputs que los humanos preferimos.',
    color: 'primary',
  },
]

export default function WhatIsLLM() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.add('animate-float-up')),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sectionRef} className="space-y-16">
      {/* Definición visual */}
      <div className="reveal opacity-0">
        <h2 className="text-3xl font-extrabold text-white mb-6">
          ¿Qué es un <span className="text-primary">Large Language Model</span>?
        </h2>
        <div className="relative rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-accent/5 p-8 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative">
            <div className="text-4xl mb-4">🧠</div>
            <blockquote className="text-xl sm:text-2xl font-semibold text-white leading-relaxed mb-4">
              "Un LLM es como un cerebro que ha leído todo internet...
              <span className="text-primary"> y lo recuerda en forma de probabilidades</span>"
            </blockquote>
            <p className="text-gray-400 text-base leading-relaxed max-w-3xl">
              Un Large Language Model es una red neuronal profunda entrenada con cantidades masivas de texto. En lugar de memorizar datos, aprende las{' '}
              <span className="text-accent font-medium">distribuciones estadísticas del lenguaje</span>: qué palabras siguen a otras, qué conceptos se relacionan, cómo razonar. El resultado es un sistema que puede generar, traducir, resumir y razonar sobre texto con una capacidad sin precedentes.
            </p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="reveal opacity-0">
        <h3 className="text-2xl font-bold text-white mb-6">Evolución histórica</h3>
        <div className="relative overflow-x-auto pb-4">
          <div className="flex gap-0 min-w-max relative">
            {/* Line */}
            <div className="absolute top-[28px] left-8 right-8 h-0.5 bg-gradient-to-r from-primary via-accent to-primary opacity-30" />
            {TIMELINE.map((item, i) => (
              <div key={i} className="flex flex-col items-center w-36 px-2">
                {/* Dot */}
                <div className={`w-4 h-4 rounded-full border-2 z-10 mb-3 ${
                  i % 2 === 0 ? 'bg-primary border-primary/50' : 'bg-accent border-accent/50'
                }`} />
                {/* Year */}
                <span className="text-xs font-mono text-gray-500 mb-1">{item.year}</span>
                {/* Name */}
                <span className={`text-sm font-bold mb-2 ${i % 2 === 0 ? 'text-primary' : 'text-accent'}`}>
                  {item.name}
                </span>
                {/* Desc */}
                <p className="text-xs text-gray-500 text-center leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it learns */}
      <div className="reveal opacity-0">
        <h3 className="text-2xl font-bold text-white mb-6">¿Cómo aprende un LLM?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LEARNING_CARDS.map((card, i) => {
            const Icon = card.icon
            return (
              <div
                key={i}
                className="card-glow rounded-xl border border-white/10 bg-white/5 p-6"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                  card.color === 'primary' ? 'bg-primary/20' : 'bg-accent/20'
                }`}>
                  <Icon size={20} className={card.color === 'primary' ? 'text-primary' : 'text-accent'} />
                </div>
                <h4 className="font-bold text-white mb-2">{card.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{card.desc}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Code snippet */}
      <div className="reveal opacity-0">
        <h3 className="text-2xl font-bold text-white mb-4">Llamada a la API de Claude</h3>
        <div className="rounded-xl border border-white/10 bg-[#0D0D14] overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <span className="text-xs text-gray-500 font-mono ml-2">example.js</span>
          </div>
          <pre className="p-6 text-sm font-mono overflow-x-auto leading-relaxed">
            <code>
              <span className="code-keyword">import</span>{' '}
              <span className="code-variable">Anthropic</span>{' '}
              <span className="code-keyword">from</span>{' '}
              <span className="code-string">'@anthropic-ai/sdk'</span>{'\n\n'}
              <span className="code-keyword">const</span>{' '}
              <span className="code-variable">client</span>{' = '}
              <span className="code-keyword">new</span>{' '}
              <span className="code-function">Anthropic</span>
              {'()\n\n'}
              <span className="code-keyword">const</span>{' '}
              <span className="code-variable">message</span>{' = '}
              <span className="code-keyword">await</span>{' client.messages.'}
              <span className="code-function">create</span>
              {'({\n  '}
              <span className="code-property">model</span>
              {': '}
              <span className="code-string">'claude-sonnet-4-6'</span>
              {',\n  '}
              <span className="code-property">max_tokens</span>
              {': '}
              <span className="code-number">1024</span>
              {',\n  '}
              <span className="code-property">messages</span>
              {': [{\n    '}
              <span className="code-property">role</span>
              {': '}
              <span className="code-string">'user'</span>
              {',\n    '}
              <span className="code-property">content</span>
              {': '}
              <span className="code-string">'Explica la atención multi-cabeza en transformers'</span>
              {'\n  }]\n})\n\n'}
              <span className="code-variable">console</span>
              {'.'}
              <span className="code-function">log</span>
              {'(message.content['}
              <span className="code-number">0</span>
              {'].text)'}
            </code>
          </pre>
        </div>
      </div>
    </div>
  )
}
