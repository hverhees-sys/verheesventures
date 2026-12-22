# Verhees Ventures, website

De website van Verhees Ventures. Alles in de map `public` staat live op https://verheesventures.com.

## Zo werkt het

- De site is één pagina: `public/index.html`, met de foto's en het logo in `public/img/` en het lettertype in `public/fonts/`.
- De site draait bij Cloudflare als Worker `verheesventures`. Er is geen build-stap: de map `public` wordt geplaatst zoals hij is.
- `src/index.js` kijkt bij elk bezoek eerst mee en stuurt de andere domeinen door naar verheesventures.com.
- `wrangler.jsonc` vertelt Cloudflare welke map de site is en waar het script staat. De naam in dat bestand moet gelijk blijven aan de naam van de Worker.
- Is deze repository in Cloudflare aan de Worker gekoppeld (Settings, Builds), dan zet Cloudflare elke wijziging op de branch `main` automatisch live.

## Domeinen en e-mail

- verheesventures.com is het hoofddomein. www.verheesventures.com verwijst daarnaar door, met het pad erbij. verheesventures.nl doet dat ook zodra dat domein er is; het script is er al klaar voor. Elk domein moet in Cloudflare als Custom Domain aan de Worker hangen (Settings, Domains & Routes), anders komt het verkeer niet bij de Worker.
- LFG@verheesventures.com komt binnen via Email Routing in Cloudflare, met een catch-all voor alle andere adressen op het domein.

## Aanpassen

- **Tekst:** staat in `public/index.html`, alleen in het Engels.
- **Kleuren:** `--rose` (`#d94e67`, logo, vormen en de knop onderaan), `--slate` (`#3a4e6c`, het onderste blok), `--soft` (`#e9e1df`, de letters op het blauw), `--blush` (`#efb0bb`, het driehoekje) en `--night` bovenaan `index.html`. Het roze staat ook in de bestanden van het logo en in de rij cirkels, en `404.html` heeft zijn eigen kopie van het blauw, het roze en de zachte letterkleur.
- **Donkere modus:** de site blijft altijd licht, ook als een telefoon in de donkere modus staat.
- **Deelplaatje:** `public/og.jpg` verschijnt als je de link deelt. Pas het aan als de kop of het logo verandert.

## Goed om te weten

- De site laadt niets van buiten: geen externe lettertypen, geen trackers, geen cookies. `public/_headers` staat dat ook niet toe. Komt er iets van buiten bij, zoals statistieken, pas dan de regel `Content-Security-Policy` in dat bestand aan.
- De foto van de Matterhorn is van Sam Ferrara (CC0, via Wikimedia Commons). Het lettertype is Host Grotesk (SIL Open Font License, zie `public/fonts/OFL.txt`). Het LinkedIn-icoon komt uit Bootstrap Icons (MIT).
