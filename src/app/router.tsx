import { createBrowserRouter } from 'react-router'
import SiteLayout from '@/layouts/SiteLayout'
import RouteError from '@/components/RouteError'
import RouteLoading from '@/components/RouteLoading'
import { rooms } from '@/content/rooms'
import { services } from '@/content/services'
import NotFoundPage from '@/pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: SiteLayout,
    ErrorBoundary: RouteError,
    HydrateFallback: RouteLoading,
    children: [
      {
        ErrorBoundary: RouteError,
        children: [
          ...(import.meta.env.DEV ? [{
            path: '__home-sample/:newsState',
            handle: { fullWidth: true },
            loader: ({ params }: { params: { newsState?: string } }) => {
              if (!['loading', 'empty', 'error'].includes(params.newsState ?? '')) {
                throw new Response('Development sample not found', { status: 404 })
              }
              return null
            },
            lazy: async () => ({ Component: (await import('@/pages/HomeResilienceSamplePage')).default }),
          }, {
            path: '__style-sample',
            handle: { fullWidth: true },
            lazy: async () => ({ Component: (await import('@/pages/StyleSamplePage')).default }),
          }, {
            path: '__service-sample/:sampleSlug',
            handle: { fullWidth: true },
            loader: ({ params }: { params: { sampleSlug?: string } }) => {
              if (!['lounge', 'massage-chair', 'content-check', 'minimal'].includes(params.sampleSlug ?? '')) {
                throw new Response('Development sample not found', { status: 404 })
              }
              return null
            },
            lazy: async () => ({ Component: (await import('@/pages/ServiceDetailSamplePage')).default }),
          }] : []),
          {
            index: true,
            handle: { fullWidth: true },
            lazy: async () => ({ Component: (await import('@/pages/HomePage')).default }),
          },
          {
            path: 'services',
            handle: { fullWidth: true },
            lazy: async () => ({ Component: (await import('@/pages/ServicesPage')).default }),
          },
          {
            path: 'make-a-booking',
            handle: { fullWidth: true },
            lazy: async () => ({ Component: (await import('@/pages/BookingPage')).default }),
          },
          {
            path: 'rooms',
            handle: { fullWidth: true },
            lazy: async () => ({ Component: (await import('@/pages/RoomsPage')).default }),
          },
          {
            path: 'our-bar',
            handle: { fullWidth: true },
            lazy: async () => ({ Component: (await import('@/pages/BarPage')).default }),
          },
          {
            path: 'cocktail-happy-hour',
            handle: { fullWidth: true },
            lazy: async () => ({ Component: (await import('@/pages/HappyHourPage')).default }),
          },
          {
            path: 'about-us',
            handle: { fullWidth: true },
            lazy: async () => ({ Component: (await import('@/pages/AboutPage')).default }),
          },
          {
            path: 'leave-a-review',
            lazy: async () => ({ Component: (await import('@/pages/ReviewPage')).default }),
          },
          {
            path: 'blog',
            lazy: async () => ({ Component: (await import('@/pages/BlogPage')).default }),
          },
          {
            path: 'blog/:slug',
            lazy: async () => ({ Component: (await import('@/pages/ArticlePage')).default }),
          },
          {
            path: 'contact',
            lazy: async () => ({ Component: (await import('@/pages/ContactPage')).default }),
          },
          {
            path: 'gallery',
            handle: { fullWidth: true },
            lazy: async () => ({ Component: (await import('@/pages/GalleryPage')).default }),
          },
          {
            path: 'faqs',
            handle: { fullWidth: true },
            lazy: async () => ({ Component: (await import('@/pages/FaqsPage')).default }),
          },
          {
            path: 'rooms/:roomSlug',
            handle: { fullWidth: true },
            loader: ({ params }) => {
              if (!rooms.some((room) => room.slug === params.roomSlug)) {
                throw new Response('Room not found', { status: 404 })
              }
              return null
            },
            lazy: async () => ({ Component: (await import('@/pages/RoomDetailsPage')).default }),
          },
          {
            path: 'services/:serviceSlug',
            handle: { fullWidth: true },
            loader: ({ params }) => {
              if (!services.some((service) => service.slug === params.serviceSlug)) {
                throw new Response('Service not found', { status: 404 })
              }
              return null
            },
            lazy: async () => ({ Component: (await import('@/pages/ServiceDetailsPage')).default }),
          },
          {
            path: '*',
            Component: NotFoundPage,
          },
        ],
      },
    ],
  },
], { basename: import.meta.env.BASE_URL })
