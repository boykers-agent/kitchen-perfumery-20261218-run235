# Kitchen Perfumery — variant screening

Brief: beginner DIY perfume inspired by the publicly listed notes of
Black Opium (coffee, vanilla, white flowers, pear, pink pepper):
grams per ingredient, mixing steps, maceration/curing, patch-test
safety, at most 1000 characters. Inspired-by only — no claim to any
brand's actual formula. All three variants use a 30 g batch so the
gram math can be checked at a glance, list ingredients base → heart
→ top (the order you weigh them in), and were scored 0–5 on:
grams completeness, mixing steps, maceration, patch-test/safety,
beginner clarity, and character economy (fits ≤1000 with margin).

## Variant A — full pyramid, 20% concentrate (6 g oils + 24 g alcohol)

Base: vanilla 1.60 g, cedarwood 0.55 g, patchouli 0.25 g.
Heart: coffee 1.10 g, jasmine 0.80 g, bitter almond 0.25 g.
Top: orange blossom 0.80 g, pear 0.55 g, pink pepper 0.10 g.
Oils total exactly 6.00 g; perfumer's alcohol 24.00 g; batch 30.00 g.
Steps: weigh base→heart→top into glass, swirl, add alcohol slowly,
amber bottle, macerate dark/cool 3–4 weeks (shake daily week 1),
rest 48 h, filter if cloudy. Safety: skin-safe/IFRA-checked oils,
supplier limits, patch test inner elbow 24 h, no eyes/irritated
skin, flammable — away from flame.
Scores: grams 5, steps 5, maceration 5, safety 5, clarity 4,
economy 4 → 28/30. Nine oils is the only beginner friction, and
the pyramid is what makes it read as inspired-by rather than generic.

## Variant B — five-oil shortcut

Vanilla 2.00 g, coffee 1.50 g, jasmine 1.00 g, orange blossom
0.90 g, pear 0.60 g (= 6.00 g) + 24.00 g alcohol. Same steps,
maceration and safety as A. Scores: grams 4, steps 5, maceration 5,
safety 5, clarity 5, economy 5 → 29/30 on paper, but it drops the
woody/patchouli base and the pink-pepper sparkle, so the dry-down
reads as sweet coffee-floral — closer to a candle than to the
inspired-by target. The brief rewards the inspired-by resemblance;
A's extra three lines buy the recognizable base.

## Variant C — pantry tincture

Vanilla extract, brewed-coffee reduction and orange peel steeped in
vodka. Scores: grams 2 (extract strength varies, no consistent
total), steps 3, maceration 3, safety 2 (food ingredients are not
skin-safe fragrance materials; oxidation/irritation risk), clarity
3, economy 4 → 17/30. Rejected: inconsistent, weaker safety story,
and "kitchen" in the title is a theme, not a licence to skip
cosmetic-grade materials.

## Decision

Variant A ships. It is the only one that hits every brief item with
checkable math (6.00 + 24.00 = 30.00 g), a base→top weighing order,
a realistic 3–4 week cure, and a complete patch-test/flammability
safety block, while staying under 1000 characters with margin.
Final text lives in `main.ts`, which asserts the length gate and
the 30.00 g total before writing `entry.txt`.
