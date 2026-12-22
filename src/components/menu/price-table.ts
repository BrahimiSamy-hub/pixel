import type { Dish } from './model'

export type Table = { dishes: Dish[]; groups: { name: string; sizes: string[] }[] }

/**
 * Dishes that all come in the same sizes read best as a table. Labels such as "Sauce rouge L" and
 * "Sauce rouge XL" share a heading: everything before the last word.
 */
export function priceTable(items: Dish[]): Table | null {
  const key = (dish: Dish) => dish.variants.map((variant) => variant.label).join('|')
  const counts = new Map<string, Dish[]>()
  for (const dish of items) if (dish.variants.length > 1) counts.set(key(dish), [...(counts.get(key(dish)) ?? []), dish])
  const dishes = [...counts.values()].sort((a, b) => b.length - a.length)[0]
  if (!dishes || dishes.length < 2) return null
  const groups: Table['groups'] = []
  for (const { label } of dishes[0]!.variants) {
    const cut = label.lastIndexOf(' ')
    const name = cut < 0 ? '' : label.slice(0, cut)
    const last = groups.at(-1)
    if (last && last.name === name) last.sizes.push(label.slice(cut + 1))
    else groups.push({ name, sizes: [label.slice(cut + 1)] })
  }
  // Six prices fit on a phone only as two short groups.
  if (dishes[0]!.variants.length > (groups.length === 2 ? 6 : 4)) return null
  return { dishes, groups }
}
