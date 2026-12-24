import chair from '@/assets/massage-chair/chair-room.png'
import headrest from '@/assets/massage-chair/headrest.png'
import controls from '@/assets/massage-chair/controls.png'
import footrest from '@/assets/massage-chair/footrest.png'
import side from '@/assets/massage-chair/side.png'

export const chairImage = { src: chair, alt: 'Cream Dorchester Inn massage chair beside a potted plant in a sunlit room', width: 941, height: 1672 }

export const chairDetails = [
  { id: 'chair-headrest', caption: 'Cushioned headrest', image: { src: headrest, width: 459, height: 359, alt: 'Padded headrest above a diamond-quilted backrest' } },
  { id: 'chair-controls', caption: 'Controls within reach', image: { src: controls, width: 459, height: 381, alt: 'Screen and gold dial beside the armrest' } },
  { id: 'chair-footrest', caption: 'Leg and foot support', image: { src: footrest, width: 459, height: 381, alt: 'Individual padded rests for the calves and feet' } },
  { id: 'chair-side', caption: 'The Dorchester crest', image: { src: side, width: 459, height: 359, alt: 'Gold Dorchester Inn crest on the cream side panel' } },
]
