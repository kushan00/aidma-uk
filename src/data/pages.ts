import raw from './content/pages.json'

/*
 * Page content adapted from jfzlp.com (AIDMA has JFZ's permission to reuse its text and photos):
 * every product, solution and inspiration page, generated into content/pages.json from the live JFZ pages
 * (JFZ's name replaced by AIDMA; JFZ-only facts such as its head office removed).
 * Photos live in assets/images/jfz and are looked up by file name.
 */

const files = import.meta.glob('../assets/images/jfz/*', { eager: true, import: 'default' }) as Record<string, string>

/** URL of a photo in assets/images/jfz, by file name. */
export const photo = (name?: string | null) => (name ? files[`../assets/images/jfz/${name}`] : undefined)

export type DocImage = { src: string; alt?: string; cap?: string }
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
  kind: DocKind
  slug: string
  name: string
  tagline?: string
  hero?: string
  slides?: DocImage[]
  intro: { paras?: string[]; bullets?: string[]; image?: DocImage; links?: DocLink[]; cards?: DocCard[] }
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
    if (d) list.push({ ...d, line: c.text ?? d.tagline ?? '', cover: block?.images?.[i]?.src ?? d.hero })
  })
  return list
})()
