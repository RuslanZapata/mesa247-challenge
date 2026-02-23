type EventName = 'SearchPerformed' | 'FilterApplied' | 'RestaurantViewed'

type AnalyticsPayloads = {
  SearchPerformed: { query: string }
  FilterApplied: { filter: string; value?: boolean }
  RestaurantViewed: { id: string }
}

const analytics = {
  track<K extends EventName>(eventName: K, payload?: AnalyticsPayloads[K]) {
    console.log(`[Analytics Track]: ${eventName}`, payload)
  },

  identify(userId: string) {
    console.log(`[Analytics Identify]: ${userId}`)
  },

  screen(screenName: string, payload?: Record<string, unknown>) {
    console.log(`[Analytics Screen]: ${screenName}`, payload)
  },
}

export { analytics }