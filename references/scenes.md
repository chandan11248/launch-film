# The scenes: every picture and what it says

Each line of `room` is one scene. The camera travels from scene to scene, the block of colour runs ahead, and in the end all scenes stand together once more as a small world. A scene is not decoration: each picture says something by itself. Choose the picture that says your sentence even without sound.

The examples belong to a film about the bicycle. Take the form, not the words.

**The real things.** `npm run things` finds them. People believe what they see: a film about something real shows it.

| "do" | One sees | It says | Example |
|---|---|---|---|
| `symbol` | the block stands there like a curtain, it opens at the name, and the real symbol stands behind it, cut out of thick board | this is it, and this is its name | `{"do": "symbol", "image": "photos/symbol.svg", "say": "In that year it got its name: Rover.", "show": "It got its *name.*"}` |
| `page` | a real page of the web stands there as a large sheet, the camera goes close, and a marker runs over its words | here it stands, everybody can read it | `{"do": "page", "image": "photos/page-museum.jpg", "say": "The museum has no doubt who was first.", "text": "the first modern bicycle"}` |
| `photos` | 1 to 4 real pictures stand there as large prints, the camera goes from one to the next | this is how it really looked | `{"do": "photos", "say": "This is how they rode.", "show": "How they *rode.*", "items": [{"image": "photos/runner-1.jpg", "name": "1819"}]}` |

**Things seen from the front**

| "do" | One sees | It says | Example |
|---|---|---|---|
| `words` | huge letters of thick paper stand up, word by word. Show the words the sentence begins with: until the first one is spoken nothing is there | this sentence counts | `{"do": "words", "say": "Nobody thought of pedals.", "show": ["Nobody thought", "of *pedals.*"]}` |
| `gate` | a wall of slats turns, and sunlight falls through | something opens, begins, becomes possible | `{"do": "gate", "say": "Then a workshop in Paris opened a door.", "show": "A door *opened.*", "on": "opened"}` |
| `number` | flip cards stop at one number | so large, so small, so many | `{"do": "number", "say": "It took nearly fifty years.", "number": "50", "show": "years without *pedals*"}` |
| `bars` | 2 to 5 bars grow, one of them is the block | much more than before, much more than others | `{"do": "bars", "say": "First thousands were built, then millions.", "show": "Then came *millions.*", "items": [{"name": "1890", "value": 40000, "text": "40K"}, {"name": "1899", "value": 1000000, "text": "1M", "best": true}]}` |
| `timeline` | the block walks along a road, and signs rise; a station can have a real picture: `"image": "photos/runner-1.jpg"` | one thing led to the next | `{"do": "timeline", "say": "First a wooden runner. Then pedals.", "items": [{"date": "1817", "name": "Runner", "text": "Wood, and no pedals"}, {"date": "1863", "name": "Pedals", "text": "On the front wheel"}]}` |
| `cards` | 2 to 6 cards are dealt | these things belong to it | `{"do": "cards", "say": "It needs no fuel, no road and no licence.", "show": "It needs *nothing.*", "items": [{"name": "Fuel", "text": "Breakfast is enough"}, {"name": "Road", "text": "A path will do"}, {"name": "Licence", "text": "Just get on"}]}` |
| `cards` with `back` | the cards turn round at one word, and their other side shines in the colour of the film | it looks like this, but it is that | `{"do": "cards", "say": "What was a toy became a tool.", "show": "It *turned.*", "on": "became", "items": [{"name": "A toy", "back": "A tool"}, {"name": "For men", "back": "For all"}]}` |
| `stairs` | the block climbs step by step | it goes up, one after the other | `{"do": "stairs", "say": "Wheel, pedal, chain, tyre.", "show": "Step by *step.*", "items": [{"name": "Wheel"}, {"name": "Pedal"}, {"name": "Chain"}, {"name": "Tyre"}]}` |
| `chat` | a question is typed, the answer comes | somebody asks, and gets an answer | `{"do": "chat", "say": "So who put the pedals on?", "show": "Who *was* it?", "ask": "Who invented pedals?", "answer": ["Two men in Paris.", "They still argue."]}` |
| `bridge` | planks close the gap between two sides, the block goes over | this brings two sides together | `{"do": "bridge", "say": "It brought the village to the city.", "show": "The way *in.*", "on": "city", "items": [{"name": "Village"}, {"name": "City"}]}` |

**Things seen from above**

| "do" | One sees | It says | Example |
|---|---|---|---|
| `order` | papers in a mess fly into neat rows | chaos becomes order | `{"do": "order", "say": "Many workshops tried, until one form was left.", "show": "One *form* was left.", "on": "one"}` |
| `crowd` | all turn the same way, one does not | one is different | `{"do": "crowd", "say": "Everybody walked. One man rolled.", "show": "One man *rolled.*", "on": "rolled"}` |
| `maze` | a long way through a maze, then the walls fall and the way is straight | it was difficult, and it is simple now | `{"do": "maze", "say": "It was a long way, and then it was simple.", "show": "Then it was *simple.*", "on": "simple"}` |
| `grow` | one becomes two, four, five hundred | it spreads | `{"do": "grow", "say": "One street, then every street.", "show": "Then *every* street."}` |
| `wave` | a sea of pins moves, and one word rises out of it | this is the name to remember | `{"do": "wave", "say": "They called it the safety bicycle.", "word": "Safety"}` |
| `time` | a sundial, and the shadow goes round | time goes by | `{"do": "time", "say": "And for fifty years nothing happened.", "show": "*Fifty* years"}` |

## What makes them work

- **Name the things in the order in which they stand in `items`.** Then every card, bar, step or sign appears exactly when its word is spoken: "Wheel, pedal, chain, tyre." With one sentence for each thing, each comes with its own sentence. A bar rises when its number is spoken.
- **`on` is the word at which it happens**: the wall opens, the mess finds order, the walls fall, the cards turn. It must be one word of `say`, best the last one that counts.
- **Show the real thing early**, best in the second scene. In `symbol` the curtain opens at the name, so let the name be the last word of `say`, or nearly. In `page` say it in your own words, and let the marker show theirs. On a picture say only what one really sees there.
- **Change between front and above.** Two or three scenes from the front, then one from above: that is the rhythm of the camera.
- **Begin with a picture that asks something** (`crowd`, `maze`, `gate`, `order`, `time`, `words`, `chat`), and never with a list. Put the surprise into the middle. End with `words`, `gate` or `grow`.
- **A picture is strong only once** (`cards` with and without `back` are the same picture). Only `words` may come twice, and `timeline` may go on over two or three lines.

## Limits

| Field | At most |
|---|---|
| `say` | 12 words, 16 is the end. Numbers as words: "twenty twenty-three", "two hundred thousand" |
| `show` | 6 words; one or two of them between `*` get the colour. With a full stop at the end, like a sentence |
| `name`, `back` in `items` | 1 to 3 words, 26 letters |
| `text` in `items` | 7 words |
| `number` | 10 signs, with a digit in it: `"200,000"`, `"94%"`, `"3.5x"` |
| `word` of `wave` | 10 letters, one word |
| `text` of `page` | 3 to 12 words, copied letter by letter from this page |
| `ask` | 40 letters; `answer`: 1 to 3 lines of 5 words |
| `value` of `bars` | the true number, without quotation marks: `9000`. What is written on the bar is `text`: `"9K"` |

Useful in every scene: `"hold": 0.5` is half a second of silence after the sentence, for the strongest moment. `"note": "Source: ..."` is a small line below, at most 9 words.
