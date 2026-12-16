import type {SectionOf} from '@/lib/sections'

type Props = {id: string; section: SectionOf<'testimonialsSection'>}

export function Testimonials({id, section}: Props) {
  const reviews = (section.testimonials ?? []).filter((review) => review !== null)

  return (
    <section id={id} className="bg-mist py-20 sm:py-28">
      <div className="wrap">
        <h2 className="lettering text-heading">{section.heading}</h2>
        <div className={`mt-12 grid gap-x-16 gap-y-12 ${reviews.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {reviews.map((review) => (
            <figure key={review._id}>
              <blockquote className="text-2xl leading-snug font-medium text-pretty">
                <p>“{review.quote}”</p>
              </blockquote>
              <figcaption className="mt-5">
                <span className="block font-bold">{review.clientName}</span>
                {review.context && <span className="block text-ink-soft">{review.context}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
