import { useKBar } from 'kbar'
import { ButtonPrimary } from '../components/ButtonPrimary'
import useMounted from '../lib/use-mounted'

export default function ShortcutHome() {
  const { query } = useKBar()
  const mounted = useMounted()

  if (mounted) {
    const isMac = /(Mac)/i.test(navigator.userAgent)
    const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent)

    if (isMobile) {
      return (
        <ButtonPrimary as="button" onClick={query.toggle}>
          Pressione para iniciar →
        </ButtonPrimary>
      )
    }

    if (isMac) {
      return (
        <ButtonPrimary as="button" onClick={query.toggle}>
          Pressione <kbd>⌘</kbd> <kbd>K</kbd> para iniciar →
        </ButtonPrimary>
      )
    }

    return (
      <ButtonPrimary as="button" onClick={query.toggle}>
        Pressione <kbd>ctrl</kbd> <kbd>K</kbd> para iniciar →
      </ButtonPrimary>
    )
  }

  return <div />
}
