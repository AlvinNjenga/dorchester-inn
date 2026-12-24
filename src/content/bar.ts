import counter from '@/assets/bar/hotel-bar.jpg'
import poolTable from '@/assets/bar/dorchester-bar-and-pool-table.jpg'
import type { StoryMosaicItem } from '@/components/StoryMosaic'

export const barImage = { src: counter, alt: 'Blue lights over the bottle shelves and a football match on the screen above the bar', width: 1600, height: 1200 }
export const poolImage = { src: poolTable, alt: 'Blue pool table beside cushioned booths with the bar at the far end', width: 1262, height: 766 }

export const barStories = [
  {
    id: 'bar-counter',
    title: 'A drink after a day in Nairobi',
    paragraphs: [
      'Pull up a seat at the bar after a day exploring the city. Try a cold Tusker or ask the team about a Dawa, a Kenyan cocktail. We also serve local and international beers, spirits and other cocktails.',
      'Hungry? Order a meal from our restaurant and enjoy it at the bar. For something lighter, we serve tea, coffee and snacks.',
    ],
    image: barImage,
  },
  {
    id: 'bar-pool',
    title: 'Join a game of pool',
    paragraphs: [
      'Travelling solo? A game of pool is an easy way to meet locals and fellow backpackers. Between turns, swap stories and pick up ideas for your next stop in Kenya.',
      'On match days, watch the football on our big screen. If you’d rather catch up with friends, settle into a booth and enjoy the music.',
    ],
    image: poolImage,
  },
] satisfies StoryMosaicItem[]
