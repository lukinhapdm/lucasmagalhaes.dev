import { m } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { socialIcons } from '@/components/icons/socialIcons'
import { ContactTerminal } from '@/components/contact/ContactTerminal'
import { buildContactCommands } from '@/components/contact/contactCommands'
import { Card } from '@/components/ui/Card'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { RevealGroup } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { StatusDot } from '@/components/ui/StatusDot'
import { fadeUp } from '@/lib/motion'
import { profile } from '@/data/profile'

/** Contato: selo de disponibilidade, terminal interativo e cards das redes sociais. */
export function Contact() {
  const { t, i18n } = useTranslation()
  const commands = useMemo(
    () => buildContactCommands(profile, t, i18n.language),
    [t, i18n.language],
  )

  return (
    <Section id="contact" heading="contact">
      <RevealGroup gap={0.08} className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <m.div variants={fadeUp}>
          <Card tilt={0} className="relative h-full overflow-hidden p-6 md:p-8">
            <div
              aria-hidden
              className="absolute -top-24 -right-24 size-64 rounded-full bg-gradient-accent opacity-20 blur-3xl"
            />
            <p className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 font-mono text-xs text-success">
              <StatusDot pulse />
              {t('contact.available')}
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted md:text-lg">
              {t('contact.description')}
            </p>
            <div className="mt-6">
              <ContactTerminal commands={commands} />
            </div>
          </Card>
        </m.div>

        <div className="grid auto-rows-fr gap-4">
          {profile.socials.map((s) => {
            const Icon = socialIcons[s.id]
            if (!Icon) return null
            return (
              <m.div key={s.id} variants={fadeUp} className="h-full">
                <Card tilt={5} className="group/social flex h-full items-center p-5">
                  <div className="flex w-full items-center gap-4">
                    <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface-2 text-fg">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">
                        <ExternalLink
                          href={s.url}
                          className="after:absolute after:inset-0 after:rounded-2xl after:content-['']"
                        >
                          {s.label}
                        </ExternalLink>
                      </p>
                      <p className="truncate font-mono text-xs text-muted">{s.handle}</p>
                    </div>
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 text-muted transition-all duration-200 group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 group-hover/social:text-accent"
                    />
                  </div>
                </Card>
              </m.div>
            )
          })}
        </div>
      </RevealGroup>
    </Section>
  )
}
