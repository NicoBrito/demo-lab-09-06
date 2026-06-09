const COLUMNS = [
  {
    title: 'Recursos',
    links: [
      { label: 'Attention Is All You Need', href: 'https://arxiv.org/abs/1706.03762' },
      { label: 'GPT-3 Paper', href: 'https://arxiv.org/abs/2005.14165' },
      { label: 'Scaling Laws for LLMs', href: 'https://arxiv.org/abs/2001.08361' },
    ]
  },
  {
    title: 'Stack',
    links: [
      { label: 'Anthropic', href: 'https://www.anthropic.com' },
      { label: 'LangChain', href: 'https://www.langchain.com' },
      { label: 'HuggingFace', href: 'https://huggingface.co' },
    ]
  },
  {
    title: 'Comunidad',
    links: [
      { label: 'r/MachineLearning', href: 'https://reddit.com/r/MachineLearning' },
      { label: 'Towards Data Science', href: 'https://towardsdatascience.com' },
      { label: 'Papers With Code', href: 'https://paperswithcode.com' },
    ]
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark/80 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-primary text-2xl font-bold">⬡</span>
              <span className="font-extrabold text-lg text-white">
                LLM <span className="text-primary">Intelligence</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Explorando la frontera de la inteligencia artificial
            </p>
          </div>

          {/* Columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-500 hover:text-accent transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            © 2025 LLM Intelligence. Contenido educativo.
          </p>
          <p className="text-xs text-gray-600">
            Construido con React + Vite + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
