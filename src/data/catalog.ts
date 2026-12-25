type InstagramPost = `p/${string}` | `reel/${string}`

export type Piece = {
  id: string
  name: string
  category: string
  description: string
  post: InstagramPost
  motif: 'rose' | 'scarf' | 'tapestry' | 'coasters'
  priceEgp?: number
  custom?: boolean
}

export const pieces: Piece[] = [
  { id: 'filet-rose', name: 'filet crochet rose', category: 'filet crochet', description: 'a rose that never needs watering, worked in an open grid of crochet stitches.', post: 'p/Dgci_TBiNiG', motif: 'rose', priceEgp: 600 },
  { id: 'mikasa-scarf', name: 'mikasa scarf', category: 'cozy accessories', description: 'mikasa’s signature scarf, in crochet. no titan fighting required.', post: 'reel/DfuUmWlRm3G', motif: 'scarf', priceEgp: 380 },
  { id: 'master-sword', name: 'master sword tapestry', category: 'filet crochet tapestry', description: 'a 46 × 73 cm wall hanging. try it against a light wall or near a window to see the stitches stand out.', post: 'p/DfrMuOJkctw', motif: 'tapestry', priceEgp: 900 },
  { id: 'custom-coasters', name: 'custom tapestry coasters', category: 'past commission', description: 'little squares with big personalities. these coasters were made to order; the next design could be yours.', post: 'p/Dg-mFTmiCVW', motif: 'coasters', custom: true },
]

