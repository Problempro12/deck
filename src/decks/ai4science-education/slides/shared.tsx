import { Frame, H1, P, C, F, T } from '../kit'

/** Тёмный слайд-разрез: начало части лекции. Единственное место, где заголовок кричит. */
export function Break({
  part,
  title,
  text,
  contour,
}: {
  part: string
  title: string
  text: string
  contour: 'a' | 'b' | 'c'
}) {
  return (
    <Frame tone="dark" contour={contour} crest>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%', paddingBottom: 24 }}>
        <span style={{ fontFamily: F.mono, fontSize: T.label, color: C.ochre, marginBottom: 28 }}>{part}</span>
        <H1 dark size={T.hero} width={980} style={{ lineHeight: 1.04 }}>
          {title}
        </H1>
        <P dark size={T.lead} width={760} style={{ marginTop: 32 }}>
          {text}
        </P>
      </div>
    </Frame>
  )
}
