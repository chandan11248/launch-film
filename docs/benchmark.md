# Benchmark: all numbers, and how they were measured

December 2026, on a MacBook Pro with M4 Pro and 24 GB of memory. The short version is in the [README](../README.md#benchmark-how-good-must-the-model-be).

## The models

| | DeepSeek V4.1 Flash | Qwen3 8B |
|---|---|---|
| Version | build 1214, in OpenCode `deepseek-v4.1-flash-free` | `mlx-community/Qwen3-8B-4bit`, a model of April 2025 |
| Parameters | 552 billion, 16 billion of them active for each word it writes | 8.2 billion, stored with 4 bits each |
| Ran on | a server of the provider | the Mac itself |
| Thinking | on, as OpenCode sets it | switched off |
| Can look at pictures | yes | no |
| Artificial Analysis Intelligence Index v5.1.1 | 40 at its highest setting, 37 at its normal one, 35 at its lowest, 25 without thinking | no score |

The best model in this ranking has 65 (Claude Opus 5.6). Read on 30 December 2026: [DeepSeek V4.1 Flash](https://artificialanalysis.ai/models/deepseek-v4-1-flash), [Qwen3 8B](https://artificialanalysis.ai/models/qwen3-8b-instruct), [the ranking](https://artificialanalysis.ai/leaderboards/models), [DeepSeek's own model card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash).

## `/film` with DeepSeek V4.1 Flash

OpenCode 2.0.29 with a clean profile: no settings and no other helpers. One sentence was typed. Nobody helped, chose or corrected anything. Only the café film needed an answer, because the AI asked for its name, day and street.

| The wish | Steps | Minutes | The AI | The computer | Sent back | Final check |
|---|---|---|---|---|---|---|
| `the history of the bicycle` | 61 | 21.5 | 9.7 | 11.8 | 2 | 12 of 12 |
| `launch of google gemini` | 61 | 18.9 | 5.1 | 13.8 | 2 | 11 of 11 |
| `history of claude models` | 188 | 47.2 | 26.1 | 21.1 | 3 | 11 of 11 |
| `make the gemini film darker, with a deep cinema voice and other music` | 45 | 9.9 | 2.5 | 7.4 | 0 | 11 of 11 |
| `hey make me a cool video for my cafe opening on friday …` | 51 | 12.1 | 5.5 | 6.6 | 5 | not done |
| a small change to the film about Claude | 3 | 0.8 | 0.8 | 0 | 0 | not done |

- **Steps:** every command the AI ran and every file it read or wrote.
- **The AI, the computer:** how many of the minutes the model was thinking and writing, and how many the commands took: looking things up, voice, drawing, checks.
- **Sent back:** how often the program found something wrong in a text file or in a picture. The AI repaired it by itself every time. That is the idea of the kit: the model may make mistakes, because the program finds them.
- **Two runs were not finished** because OpenCode's free offer has a limit. On 29 December it was reached after about 300 answers of the model; the next day it worked again. Nothing is lost when that happens: `/film` goes on where it stopped.
- **The versions differ.** The bicycle film was made on 30 December with version 1.0, before its last small repairs. The others were made one day earlier with an older version: fewer scenes, no real symbols, pages or photographs, and 11 instead of 12 points in the final check. Several of them were made at the same time and had to wait for each other.

What it would cost without the free offer, at [OpenCode's list price](https://opencode.ai/docs/console/models/) of that day ($0.30 for a million tokens of new text, $0.006 from the cache, $1.20 written):

| Film | New text read | Read again from the cache | Thought and written | Price |
|---|---|---|---|---|
| bicycle | 79,000 | 2.3 million | 30,000 | $0.07 |
| Gemini | 119,000 | 2.3 million | 39,000 | $0.10 |
| Claude | 357,000 | 11.6 million | 180,000 | $0.39 |
| Gemini, darker | 60,000 | 1.1 million | 9,000 | $0.04 |

## A film about a product with Qwen3 8B

29 December, with an older version of the kit and its way for your own product: a fixed storyboard, a real terminal, real pages ([`SKILL.md`](../SKILL.md)). The task was a launch film for the free tool Datasette with the bird sightings of an invented club. The model ran in a tiny program with three tools: run a command, read a file, write a file.

It started eight times from an empty folder, and after each time the kit was improved. That was the purpose: where a model of this size got stuck, a message was not clear enough.

- **1 to 5** got stuck on the way.
- **6** made the whole film, after one restart. It passed 10 of 11 points. The eleventh, four empty pictures, was a mistake of the kit and is repaired.
- **7** was stopped by a mistake in the test program.
- **8** went from the empty folder to the drawing of the film in 61 steps and 9 minutes, without help. There it was stopped, because the model and the drawing together needed too much memory. Five lines of its text were corrected by hand, and the finished film passed 11 of 11.

So a model of this size can do it, but it is the lower end, and its story was plainer. `/film` asks for more, such as looking things up and choosing pictures, and was not tested with it.

## What these numbers do not say

- Whether a film is beautiful. The final check measures technique, not taste.
- How often it works. Every wish was tried only once, and the makers of the kit chose the wishes.
- What happens between 8 and 552 billion parameters. Nobody has tested that yet.

## Add your model

1. Open your AI tool in an empty folder and write `/film the history of the bicycle`, so that everybody has the same task.
2. Do not help. If it stops, note where.
3. [Tell us](https://github.com/chandan11248/launch-film/issues/new/choose) ("A film I made"): the model and its size, the AI tool, the computer, the minutes, and the last lines of the final check.

A film that failed is just as useful as one that worked.
