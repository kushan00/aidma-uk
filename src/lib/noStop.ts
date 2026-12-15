import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'

/**
 * Headings have no full stop at the end (client feedback, 15 December 2026).
 * Removes a trailing "." from the last text in a heading, also inside <em> or <span>.
 */
export function noStop(node: ReactNode): ReactNode {
  if (typeof node === 'string') return node.replace(/\.(\s*)$/, '$1')
  if (Array.isArray(node)) {
    const list = Children.toArray(node)
    for (let i = list.length - 1; i >= 0; i--) {
      const item = list[i]
      if (typeof item === 'string' && !item.trim()) continue
      list[i] = noStop(item) as (typeof list)[number]
      break
    }
    return list
  }
  if (isValidElement(node)) {
    const el = node as ReactElement<{ children?: ReactNode }>
    if (el.props.children === undefined) return el
    return cloneElement(el, undefined, noStop(el.props.children))
  }
  return node
}
