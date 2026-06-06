export function generateShareableLink(pasteId) {
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const url = `${origin}/pastes/${pasteId}`
  console.log('Generated shareable link:', url)
  return url
}
