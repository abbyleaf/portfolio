/** Private pages that no tracking tag may load on. */
const PRIVATE = ["/jobtracker"];

export const isPrivatePath = (pathname: string) => PRIVATE.some((path) => pathname.startsWith(path));
