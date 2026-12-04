export function relativeRoute(route: string) {
  return route.length <= 200 && /^\/(?!\/)[^\s\\]*$/.test(route)
}
