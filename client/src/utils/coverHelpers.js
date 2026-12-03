export function slug(text = '') {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function hueOf(text = '') {
  return [...text].reduce(
    (acc, character) => (acc * 31 + character.charCodeAt(0)) % 360,
    7
  )
}