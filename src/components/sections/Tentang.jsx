import { site } from '../../data/site.js'
import { Container, Grid } from '../ui/Container.jsx'
import { Eyebrow } from '../ui/Eyebrow.jsx'
import { FadeUp } from '../ui/FadeUp.jsx'
import { ImageFrame } from '../ui/ImageFrame.jsx'
import { ScrollWords } from '../ui/ScrollWords.jsx'

export default function Tentang() {
  const { eyebrow, note, lead, emphasis, body, images } = site.about
  const [portrait, wide] = images

  return (
    <section id="tentang" aria-labelledby="tentang-title" className="relative bg-ink py-section">
      <Container>
        <h2 id="tentang-title" className="sr-only">
          {eyebrow}
        </h2>
        <Grid className="gap-y-8 md:gap-y-10">
          <FadeUp y={12} className="col-span-full lg:col-span-4">
            <Eyebrow>{eyebrow}</Eyebrow>
          </FadeUp>

          <div className="col-span-full lg:col-start-2 lg:col-end-11 lg:row-start-2">
            <FadeUp y={12}>
              <p className="mono-caps mb-8 text-mute lg:mb-12">{note}</p>
            </FadeUp>
            <ScrollWords
              id="tentang-lead"
              text={lead}
              emphasis={emphasis}
              emphasisClassName="text-brass"
              offset={['start 85%', 'end 45%']}
              range={[0, 1]}
              className="max-w-[26em] font-display text-lead font-light text-bone"
            />
          </div>

          <ImageFrame
            photo={portrait.photo}
            ratio={portrait.ratio}
            pos={portrait.pos}
            mono={portrait.mono}
            parallax
            caption={portrait.caption}
            sizes="(min-width: 64rem) 15vw, 70vw"
            className="col-span-3 col-start-2 mt-4 md:col-span-4 md:col-start-3 lg:col-span-2 lg:col-start-11 lg:row-start-2 lg:mt-32"
          />

          <FadeUp
            as="p"
            delay={0.1}
            className="col-span-full max-w-[62ch] text-body text-mute lg:col-span-4 lg:col-start-9 lg:row-start-3 lg:self-end"
          >
            {body}
          </FadeUp>

          <ImageFrame
            photo={wide.photo}
            ratio={wide.ratio}
            pos={wide.pos}
            mono={wide.mono}
            parallax
            caption={wide.caption}
            sizes="(min-width: 64rem) 55vw, 100vw"
            className="col-span-full lg:col-span-7 lg:col-start-2 lg:row-start-3 lg:mt-vgap"
          />
        </Grid>
      </Container>
    </section>
  )
}
