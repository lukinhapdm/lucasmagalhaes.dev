import type { TFunction } from 'i18next'
import type { Profile } from '@/types/content'

/** Comando do terminal do Contato: nome digitável, descrição e efeito ao executar. */
export interface ContactCommand {
  name: string
  description: string
  /** Executa o efeito e devolve as linhas de saída. */
  run: () => string[]
}

function openExternal(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

function download(href: string) {
  const a = document.createElement('a')
  a.href = href
  a.download = ''
  a.click()
}

/** Monta os comandos de ação a partir do perfil (redes sociais + CV). */
export function buildContactCommands(
  profile: Profile,
  t: TFunction,
  lang: string,
): ContactCommand[] {
  return [
    ...profile.socials.map<ContactCommand>((s) => ({
      name: s.id,
      description: t('contact.terminal.openDesc', { name: s.label }),
      run: () => {
        openExternal(s.url)
        return [t('contact.terminal.opening', { name: s.label }), `→ ${s.url}`]
      },
    })),
    {
      name: 'cv',
      description: t('contact.terminal.cvDesc'),
      run: () => {
        download(profile.cvUrl[lang === 'en' ? 'en' : 'pt'])
        return [t('contact.terminal.downloading')]
      },
    },
  ]
}
