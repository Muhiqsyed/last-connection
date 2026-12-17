# Last Connection

An AI-assisted, dependency-free bus transfer decision simulator with fictional data.

## Open
Extract the ZIP, then open `dist/index.html` in Chrome, Edge, or Firefox. No account, live feeds, npm install, or internet access is needed for the extracted files.

## Demo (45 seconds)
1. Use **Even split**. With the feeder six minutes late and 18 riders aboard it, the model recommends holding six minutes. One group on board misses the tight onward transfer and a second group misses a later one.
2. Keep the delay at six minutes and reduce feeder riders to zero. The model now recommends leaving immediately. Select **Tight onward connections** for a less extreme example.
3. Set **Even split** to a three-minute feeder delay. The three-minute hold can now catch the feeder and costs less than six minutes.
4. Compare the per-group breakdown. Open **How the recommendation works** to explain passenger-minutes and the no-double-counting rule.

## Model
For each fixed decision (0, 3, 6 minutes), calculate a delay relative to each group's original itinerary. Groups who make their planned transfer experience the hold time; groups missing it get a predetermined backup arrival penalty instead. Minimize total extra passenger-minutes, then missed riders, then hold duration. Equality at departure is counted as a catch. Sliders are independent of transit agency data. No GPS, no routing service, no real deployment claims.

## Files
`dist/model.js` contains pure simulation logic; `dist/ui.js` connects it to the sliders; `dist/index.html` and CSS render the application; `test.cjs` exercises the model and DOM wiring without dependencies.

## Tests
Install Node.js if needed and run `node --test test.cjs` from the extracted folder. A browser is sufficient to run the application itself.

