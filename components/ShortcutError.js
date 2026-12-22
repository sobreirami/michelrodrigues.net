import { ButtonPrimary } from '../components/ButtonPrimary'
import useMounted from '../lib/use-mounted'

export default function ShortcutError() {
  const mounted = useMounted()

  if (mounted) {
    const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent)

    if (isMobile) {
      return (
        <ButtonPrimary as="a" href="/">
          Pressione para ir a home →
        </ButtonPrimary>
      )
    }

    return (
      <ButtonPrimary as="a" href="/">
        Pressione <kbd>G</kbd> <kbd>H</kbd> para ir a home →
      </ButtonPrimary>
    )
  }

  return <div />
}
