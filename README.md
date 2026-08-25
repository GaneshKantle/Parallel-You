# Parallel You

An interactive exhibition about **one birth moment**: the sky, the numbers, the world, a point on the Earth — then that same life placed against human history, the planet, and the universe.

No accounts. No astrology. No invented people.

---

## What this is

You enter a date, time, and place of birth. Parallel You builds a quiet scroll experience around **that exact instant** — not a generic age calculator, not a personality quiz, and not a cosmic widget shown the same way to everyone.

The product claim is simple:

> **Enter the night you were born — then walk outward until one life looks almost invisible.**

---

## Why it exists (and what is unique)

Cosmic timelines already exist elsewhere: life vs Earth vs the universe is a familiar idea. **That zoom alone is not what makes Parallel You distinct.**

What is unique is the **full sequence around one real birth moment**:

1. **Specificity** — your date, time, and place, not a demo age
2. **Sequence** — intimate → historical → cosmic, in one continuous exhibition
3. **Restraint** — observational tone, sourced facts, empty when unknown — not motivational spam or fake precision

Most comparable sites do one thing: a cosmic calendar, an age counter, a history yearbook, or a globe. Parallel You combines them into a single path that always refers back to the same person.

---

## The experience

| Section | What you see |
| --- | --- |
| **Your Moment** | The birth date, time, and place as an identity beat |
| **Exact Moment** | Sky and place for that instant (moon, sun, location) |
| **Life In Numbers** | Days, hours, orbits, and similar spans since birth |
| **World When You Arrived** | Curated notes from around that year |
| **Parallel Map** | Birthplace on Earth among statistical birth activity — not invented people |
| **Life Alongside History** | Public events at ages along your life |
| **At Your Age** | Year capsules for when you were 1, 5, 10, … |
| **Human Scale** | Your lifetime zoomed out through civilization, *Homo sapiens*, Earth, and the universe |
| **Share** | A quiet poster of what could be known about that night |

**Human Scale** is the closing perspective beat. Alone, “your life is tiny on a cosmic timeline” is not original. Here it matters because the tiny **YOU** marker is the same life whose moon phase, birthplace, and age-10 world you already saw.

---

## What this is not

- Astrology or natal charts
- Social matching, accounts, or chat
- Invented “parallel” people
- A statistics dashboard or generic infographic site
- Guaranteed weather/history for every year (missing data stays empty)

---

## Data principles

Facts are typed by provenance:

| Source | Meaning |
| --- | --- |
| `calculated` | Derived from the birth instant (e.g. age, moon geometry) |
| `api` / `retrieved` | Looked up from an external service |
| `historical` | Curated public record |
| `estimate` | Approximate; shown with a note |
| `placeholder` / `unavailable` | Not claimed as fact |

Uncertainty is labeled. Empty years stay empty. Estimates (civilization start, age of Earth, etc.) are never presented as exact origins.

---

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Enter a birth moment on the landing page; the exhibition opens at `/explore`.

---

## Stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS, Framer Motion
- Luxon for time math; curated catalogs under `data/` with selectors in `lib/`

---

## Project layout (high level)

```
app/                  # routes (landing, explore)
components/
  landing/            # birth input
  explore/            # core moment sections + share
  world/              # world when you arrived
  life-history/       # life alongside history
  age/                # at your age
  scale/              # human scale
  experience/         # globe / map, source captions
data/                 # curated catalogs
lib/                  # resolve, calculate, format
```
