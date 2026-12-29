/** Robots, link previews and speed tests: never counted as visits. */
const BOTS = /bot|crawl|spider|slurp|lighthouse|pagespeed|headless|preview|facebookexternalhit|whatsapp\/|curl|wget|python|axios|monitor|Nexus 5X Build\/MMB29P/i

export const isRobot = (userAgent: string | null) => !userAgent || BOTS.test(userAgent)
