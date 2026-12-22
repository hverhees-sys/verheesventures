/**
 * Verhees Ventures: de Worker achter verheesventures.com.
 *
 * Doet twee dingen:
 * 1. Stuurt bezoekers van verheesventures.nl en de www-varianten door naar
 *    https://verheesventures.com, met het pad erbij.
 * 2. Laat al het andere over aan de bestanden in de map public.
 */

const HOOFDDOMEIN = 'verheesventures.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Testadressen (workers.dev, localhost) blijven staan.
    const host = url.hostname.toLowerCase();
    const isTest = host.endsWith('.workers.dev') || host === 'localhost' || host === '127.0.0.1';
    if (host !== HOOFDDOMEIN && !isTest) {
      return Response.redirect('https://' + HOOFDDOMEIN + url.pathname + url.search, 301);
    }

    return env.ASSETS.fetch(request);
  },
};
