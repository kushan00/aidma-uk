import { ButtonLink } from '../components/ui/Button'
import { useTitle } from '../lib/useTitle'

/** 404: a hang tag swinging on its string. */
export default function NotFound() {
  useTitle('Page not found')
  return (
    <section className="wrap grid min-h-[70vh] items-center gap-12 py-20 md:grid-cols-2">
      <div className="flex justify-center">
        <div className="origin-top animate-swing" aria-hidden="true">
          <div className="mx-auto h-24 w-px bg-taupe" />
          <div className="relative flex h-[300px] w-[190px] flex-col items-center justify-center gap-2 bg-navy text-cream shadow-[0_30px_50px_-25px_rgb(7_14_69/0.6)]">
            <span className="absolute top-5 size-3.5 rounded-full border border-gold-soft bg-cream" />
            <span className="font-serif text-[72px] font-light leading-none">404</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-soft">Label missing</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <p className="eyebrow">Page not found</p>
        <h1 className="display">
          This page has <em>come loose.</em>
        </h1>
        <p className="lead max-w-[460px]">The page you are looking for has moved or no longer exists. Let’s get you back to something useful.</p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink to="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink to="/products" variant="line">
            View products
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
