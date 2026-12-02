import { useState, type ComponentType } from 'react'
import { BentoGrid, RecipesStrip } from './components/bento/BentoGrid'
import { Footer, Header, Hero } from './components/layout/Layout'
import { CinemaPanel } from './components/panels/CinemaPanel'
import { ReadingPanel } from './components/panels/ReadingPanel'
import { FashionPanel } from './components/panels/FashionPanel'
import { GymPanel, MusicPanel, RecipesPanel } from './components/panels/SimplePanels'
import { Dialog } from './components/ui/Dialog'
import { PanelShell } from './components/ui/PanelShell'
import { hobbyById } from './data/hobbies'
import { recipes } from './data/site'
import type { PanelId } from './data/types'
import { usePanelRoute } from './hooks/usePanelRoute'

const panels: Record<PanelId, { kicker: string; title: string; Body: ComponentType }> = {
  academia: { kicker: `${hobbyById.academia.number} · Hobby`, title: hobbyById.academia.title, Body: GymPanel },
  cinema: { kicker: `${hobbyById.cinema.number} · Hobby`, title: hobbyById.cinema.title, Body: CinemaPanel },
  leitura: { kicker: `${hobbyById.leitura.number} · Hobby`, title: hobbyById.leitura.title, Body: ReadingPanel },
  musica: { kicker: `${hobbyById.musica.number} · Hobby`, title: hobbyById.musica.title, Body: MusicPanel },
  moda: { kicker: `${hobbyById.moda.number} · Hobby`, title: hobbyById.moda.title, Body: FashionPanel },
  receitas: { kicker: 'Extra', title: recipes.title, Body: RecipesPanel },
}

export default function App() {
  const { panel, open, close } = usePanelRoute()
  // Mantém o último painel montado enquanto a gaveta anima a saída.
  const [lastPanel, setLastPanel] = useState(panel)
  if (panel !== null && panel !== lastPanel) setLastPanel(panel)
  const shownId = panel ?? lastPanel
  const active = shownId ? panels[shownId] : null

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 pb-16 md:gap-16 md:px-8">
        <Hero />
        <div className="flex flex-col gap-3">
          <BentoGrid onOpen={open} />
          <RecipesStrip onOpen={() => open('receitas')} />
        </div>
      </main>
      <Footer />

      <Dialog open={panel !== null} onClose={close} labelledBy="panel-title" variant="drawer">
        {active && shownId && (
          <PanelShell key={shownId} titleId="panel-title" kicker={active.kicker} title={active.title} onClose={close}>
            <active.Body />
          </PanelShell>
        )}
      </Dialog>
    </>
  )
}
