import { useCallback, useEffect, useState } from 'react'
import type { PanelId } from '../data/types'

const PANELS: readonly PanelId[] = ['academia', 'cinema', 'leitura', 'musica', 'moda', 'receitas']

function readHash(): PanelId | null {
  const id = decodeURIComponent(window.location.hash.slice(1))
  return (PANELS as readonly string[]).includes(id) ? (id as PanelId) : null
}

/**
 * A gaveta aberta fica no hash da URL (#cinema, #leitura...):
 * dá para compartilhar o link, e o botão "voltar" do navegador fecha a gaveta.
 */
export function usePanelRoute() {
  const [panel, setPanel] = useState<PanelId | null>(readHash)

  useEffect(() => {
    const sync = () => setPanel(readHash())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const open = useCallback((id: PanelId) => {
    window.history.pushState({ panel: id }, '', `#${id}`)
    setPanel(id)
  }, [])

  const close = useCallback(() => {
    const state = window.history.state as { panel?: PanelId } | null
    if (state?.panel) {
      // Aberta por clique: voltar desfaz a entrada no histórico (popstate limpa o estado).
      window.history.back()
    } else {
      // Aberta por link direto: só limpa o hash.
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
      setPanel(null)
    }
  }, [])

  return { panel, open, close }
}
