import raw from './content/pages.json'

/*
 * Page content for products, solutions and inspiration (text adapted from jfzlp.com with JFZ's permission;
 * JFZ's name replaced by AIDMA, JFZ-only facts removed). JFZ's photos are NOT used: image references in
 * content/pages.json that are not AIDMA photos resolve to nothing and show an "Image to come" placeholder.
 */

const files = import.meta.glob('../assets/images/aidma/*', { eager: true, import: 'default' }) as Record<string, string>

/** URL of an AIDMA photo in assets/images/aidma, by file name (with or without .webp); undefined for anything else. */
export const photo = (name?: string | null) => (name ? (files[`../assets/images/aidma/${name}`] ?? files[`../assets/images/aidma/${name}.webp`]) : undefined)

/** `position` is the CSS object-position used when the photo is cropped to its frame, e.g. '50% 60%'. */
export type DocImage = { src: string; alt?: string; cap?: string; position?: string }
/** A short definition shown in a card beside the intro text (e.g. "What is a Digital Product Passport?"). */
export type DocAside = { eyebrow?: string; title: string; paras?: string[]; carriers?: string[]; holds?: string[] }
export type DocCard = { title: string; text?: string; to?: string }
export type DocLink = { label: string; text?: string; to: string; image?: string }
export type DocBlock = {
  title?: string
  paras?: string[]
  bullets?: string[]
  cards?: DocCard[]
  images?: DocImage[]
  table?: string[][]
  links?: DocLink[]
}
export type DocKind = 'product' | 'solution' | 'inspiration' | 'collection'
export type PageDoc = {
  /** Colour palette (collections). */
  colors?: string[]
  kind: DocKind
  slug: string
  name: string
  tagline?: string
  hero?: string
  slides?: DocImage[]
  intro: { paras?: string[]; bullets?: string[]; image?: DocImage; links?: DocLink[]; cards?: DocCard[]; aside?: DocAside }
  blocks?: DocBlock[]
  faqs?: { q: string; a: string }[]
  closing?: string
}

const docs = raw as unknown as Record<string, PageDoc>

export const getDoc = (kind: DocKind, slug: string): PageDoc | undefined => docs[`${kind}:${slug}`]

export type Collection = PageDoc & { line: string; cover?: string }

/** The twelve creative collections, in the order of the inspiration page. */
export const collections: Collection[] = (() => {
  const hub = docs['inspiration:hub']
  const block = hub?.blocks?.find((b) => b.title === 'Creative Collections')
  const list: Collection[] = []
  ;(block?.cards ?? []).forEach((c, i) => {
    const slug = c.to?.split('/').pop() ?? ''
    const d = docs[`collection:${slug}`] ?? Object.values(docs).find((x) => x.kind === 'collection' && x.name === c.title)
    // Short display lines carry no closing full stop (client request).
    const bare = (s?: string) => s?.trim().replace(/\.$/, '')
    // AIDMA's own collection photo (assets/images/aidma/collection-<slug>.webp) when there is one.
    const own = d && photo(`collection-${d.slug}`) ? `collection-${d.slug}` : undefined
    if (d) list.push({ ...d, hero: own ?? d.hero, tagline: bare(d.tagline), line: bare(c.text ?? d.tagline) ?? '', cover: own ?? block?.images?.[i]?.src ?? d.hero })
  })
  return list
})()
