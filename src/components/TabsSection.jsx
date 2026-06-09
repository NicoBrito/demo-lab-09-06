import { useState, useEffect, useRef } from 'react'
import WhatIsLLM from '../tabs/WhatIsLLM'
import LLMArchitecture from '../tabs/LLMArchitecture'
import DataScience from '../tabs/DataScience'
import BigData from '../tabs/BigData'
import UseCases from '../tabs/UseCases'
import TryIt from '../tabs/TryIt'

const TABS = [
  { id: 'que-son', label: '¿Qué son los LLMs?', shortLabel: 'Qué son', component: WhatIsLLM },
  { id: 'arquitectura', label: 'Arquitectura Transformer', shortLabel: 'Arquitectura', component: LLMArchitecture },
  { id: 'data-science', label: 'LLMs en Data Science', shortLabel: 'Data Science', component: DataScience },
  { id: 'big-data', label: 'Big Data & LLMs', shortLabel: 'Big Data', component: BigData },
  { id: 'casos-uso', label: 'Casos de Uso Reales', shortLabel: 'Casos de Uso', component: UseCases },
  { id: 'pruebalo', label: 'Pruébalo', shortLabel: 'Pruébalo', component: TryIt },
]

export default function TabsSection() {
  const [activeTab, setActiveTab] = useState(0)
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 })
  const tabRefs = useRef([])
  const navRef = useRef(null)

  // Listen for external tab switch events (from Navbar)
  useEffect(() => {
    const handler = (e) => {
      const idx = TABS.findIndex(t => t.id === e.detail.id)
      if (idx !== -1) setActiveTab(idx)
    }
    window.addEventListener('switchTab', handler)
    return () => window.removeEventListener('switchTab', handler)
  }, [])

  // Update indicator position
  useEffect(() => {
    const el = tabRefs.current[activeTab]
    const nav = navRef.current
    if (el && nav) {
      const navRect = nav.getBoundingClientRect()
      const elRect = el.getBoundingClientRect()
      setIndicatorStyle({
        left: elRect.left - navRect.left + nav.scrollLeft,
        width: elRect.width,
      })
    }
  }, [activeTab])

  // Scroll active tab into view on mobile
  useEffect(() => {
    tabRefs.current[activeTab]?.scrollIntoView({ inline: 'nearest', behavior: 'smooth' })
  }, [activeTab])

  const ActiveComponent = TABS[activeTab].component

  return (
    <section id="tabs-section" className="min-h-screen">
      {/* Sticky tab bar */}
      <div className="sticky top-16 z-40 bg-dark/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div ref={navRef} className="relative flex gap-1 overflow-x-auto scrollbar-hide py-1">
            {TABS.map((tab, i) => (
              <button
                key={tab.id}
                ref={el => tabRefs.current[i] = el}
                onClick={() => setActiveTab(i)}
                className={`relative z-10 flex-shrink-0 px-4 py-3 text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap ${
                  activeTab === i
                    ? 'text-white'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            ))}
            {/* Sliding indicator */}
            <div
              className="absolute bottom-1 h-8 bg-primary/20 border border-primary/30 rounded-md tab-indicator pointer-events-none"
              style={{
                left: indicatorStyle.left,
                width: indicatorStyle.width,
                top: '50%',
                transform: 'translateY(-50%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div key={activeTab} className="animate-fade-in">
          <ActiveComponent />
        </div>
      </div>
    </section>
  )
}
