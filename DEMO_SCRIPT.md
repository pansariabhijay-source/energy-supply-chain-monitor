# PRAHARI — demo video script (~3 minutes)

Read the narration aloud in a normal, unhurried voice while screen-recording the
dashboard (running at http://localhost:5173). The `[SCREEN]` lines say what to
show, not what to read. Total runtime is about three minutes.

Before recording, refresh the data so "Run live" shows current numbers:
`python3 -m datapipeline.controller --force`.

---

## Scene 1 — The problem (0:00–0:30)

[SCREEN: the calm dashboard; slowly nudge the map so it's clearly live.]

"India runs on imported oil. We buy nearly ninety percent of our crude from
other countries, and about forty percent of it passes through one narrow strait
next to Iran, the Strait of Hormuz. If that strait becomes dangerous, a huge
share of the country's energy is suddenly at risk.

The real problem is speed. When a crisis hits, prices spike and it takes weeks to
arrange other supply. McKinsey found an unprepared country loses about
forty-seven extra days recovering from an oil shock. India's emergency reserve
holds only about nine and a half days."

## Scene 2 — What it is (0:30–0:50)

[SCREEN: cursor to the PRAHARI title, then gesture across the map and panels.]

"This is PRAHARI, which means watchman. It watches the world's news, ship
traffic, sanctions, and oil prices, and the moment a threat forms it answers
three questions at once: how bad is it, what does it cost India, and what should
we buy instead. Signal to recommendation in seconds."

## Scene 3 — The live run (0:50–2:00)

[SCREEN: click "Inject signal". Let the pipeline animate across the bottom.]

"Let me show you. A threat comes in. This is a real news event from our data, a
strike near Hormuz. Watch the pipeline run along the bottom: it reads the risk,
simulates the damage, ranks the routes, and writes the decision. That whole chain
finished in about twenty milliseconds.

[SCREEN: point to the risk ring, then the impact card.]

The risk dial climbs. Down here is the damage, in the language a policymaker
actually uses, rupees and days. The extra import bill runs into hundreds of
crores a day, and our reserve cover drops toward the danger line.

[SCREEN: point to the procurement card, then the reroute line on the map.]

And here's the part that makes it useful, a concrete answer. Switch to the UAE and
ship through Fujairah, a route that avoids Hormuz completely, about three days
out. You can see the new route drawn on the map. Nobody typed that in. It comes
straight out of a live map of India's real supply chain.

[SCREEN: drag the 'days to reroute' slider in the assumptions panel.]

And every assumption is open. I change one number here, and everything recomputes
live. Nothing is hidden."

## Scene 4 — On real data (2:00–2:25)

[SCREEN: click "Run live".]

"That was one injected signal. Running on the current real news, Hormuz reads
Critical, backed by seventy-seven actual events, with an even bigger cost.

[SCREEN: flip the Reactive / Anticipatory toggle to Reactive, pause, then back.]

And this switch sums up the whole idea. Reactive is the old way, the forty-seven
days. Anticipatory is what you just watched."

## Scene 5 — How it works (2:25–2:50)

[SCREEN: slowly pan the map, or briefly show http://localhost:8000/docs.]

"Under the hood, six free public feeds flow into one shared database: oil prices,
live ship positions, the sanctions list, India's import bills, and world news. On
top of that sit the risk score, a ten-thousand-path price simulation, and the
supply-chain map. We kept one rule the whole way through. Every number is computed
and can be checked by hand. We only use an AI to read the news text, never to
invent a figure."

## Scene 6 — Close (2:50–3:00)

[SCREEN: back to the full dashboard.]

"Forty-seven days, or forty-seven seconds. That's PRAHARI, built by team
f20230436, Ansh, Harsh, Aditya, and Abhijay. Thanks for watching."

---

## Recording tips

- Move the cursor slowly and pause on each result card so viewers can read it.
- If you need it shorter, cut Scene 5 — the demo in Scenes 3 and 4 is what sells it.
- Do one clean take of the Inject-signal animation; it's the visual hook.
- Common questions, short answers:
  - *Is it real-time?* Real public data, refreshed on a schedule, not a live stream.
  - *Did an AI make up the numbers?* No. Every number is computed and auditable; the AI only reads news text.
  - *Why no live ships near Hormuz?* The free tracker barely covers the Gulf; the dots prove the pipeline is live, the Hormuz risk comes from news and sanctions.
