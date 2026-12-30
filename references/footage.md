# Footage: the real terminal and the real app

Two files describe what is recorded. The tools do the recording. Nothing is ever acted or drawn: what the program does not print is not in the film.

- `terminal.json` + `npm run record -- NAME` → the terminal scene
- `shots.json` + `npm run shots -- NAME` → the screens of the room

## Before you record

1. **Run the product yourself first**, in a normal terminal or browser. Find the one command and the one page that show best what it does.
2. **Make a demo folder** with harmless example data, outside anyone's home folder if the program prints paths, for example `/tmp/demo`. Real customer data, keys, e-mail addresses and home folder names must not appear. The tools look for them and stop, but you know better than any tool what is private.
3. **Prefer short, clear output.** 10 to 40 rows, at most 96 letters wide. Turn off progress bars that redraw hundreds of times if the program allows it.

## terminal.json

```json
{
  "check": {
    "folder": "/tmp/demo",
    "prompt": "~/my-website $",
    "setup": ["export PATH=\"$PWD/bin:$PATH\""],
    "steps": [
      { "type": "stillup check site", "until": "dead links", "timeout": 20 },
      { "type": "stillup web site", "until": "is open at", "timeout": 20 }
    ]
  }
}
```

`check` is the name you choose; `film.json` calls it with `"recording": "check"`. One recording can hold several commands. Each `type` line of the terminal scene uses the next one.

| Field | What it is |
|---|---|
| `folder` | Where the shell starts. Default: the film's own folder. |
| `prompt` | What stands before the command: a short folder name that fits your product, like `~/birds $` or `~/shop $`. Without it there is only `$`. |
| `setup` | Commands run before the recording begins and wiped from the screen: paths, sample data, a clean state. |
| `env` | Extra variables, e.g. `{"NO_UPDATE_CHECK": "1"}`. |
| `allow` | Texts that look private but are meant to be public, e.g. `["hello@example.com"]`. |
| `steps` | What is typed, in order. |

A step:

| Field | What it is |
|---|---|
| `type` | Text typed letter by letter, then Enter. Keep commands under 40 letters; they stand very large in the film. |
| `paste` | Text that is pasted at once, then Enter. |
| `until` | A text that shows the program has finished: words from the *last* thing it prints, on one row. Always give it. Without it the tool waits until nothing moves any more. |
| `timeout` | Seconds to wait for it. Default 60. For an AI program that thinks for minutes, 600. |
| `quiet` | Seconds without any change that count as finished. Default 1.2. |
| `clear` | `true` empties the screen before typing. |
| `enter` | `false`: type, but do not press Enter. |
| `key` | Press one key instead: `ctrl-c`, `escape`, `tab`, `up`, `down`, `enter`, `space`, ... |
| `wait` | Do nothing for some seconds. |

After recording, the tool prints every row of the screen with its number. **Copy the `text` of a `mark` from there**, letter by letter. `npm run screen -- check` prints it again, `npm run screen -- check 3.5` shows second 3.5.

Long waits do no harm: the planner cuts to the moment that matters and never plays a wait. Full-screen programs (chat interfaces, editors, `htop`) work as well; the screen is 96 letters wide and 46 rows high.

**If it does not work**

| What you see | What to do |
|---|---|
| `"..." was not printed`, and the screen shows an error | The command fails. Run it in a normal terminal in the same folder and repair it there. |
| The same, but the output looks right | `until` is not exactly what is printed, or it breaks across two rows. Run the command after `or run:`; it puts a row in that was really printed. |
| `command not found` | The shell starts clean, without your personal settings. `setup` has to name the folder of the program: `export PATH="/full/path/bin:$PATH"`. If the tool finds the program, it prints the finished command after `or run:`. |
| `... in "setup" ... failed` | This line of `setup` does nothing. Correct it or take it out. The shell starts in `folder`, so every path in `setup` is seen from there. |
| It shows a home folder, a key or an address | Use a neutral folder and example data. It was not saved. |
| The program wants a sign-in | Sign in once outside the recording, then record. |

## shots.json

```json
{
  "base": "http://localhost:4173",
  "start": "npm run dev",
  "width": 900,
  "screens": {
    "list":   { "open": "/", "wait": "dead links" },
    "detail": { "open": "/", "wait": "dead links", "steps": [{ "click": "our starter recipe" }] },
    "report": { "open": "/report", "wait": "Summary", "steps": [{ "scroll": 600 }] },
    "note":   { "open": "/doc/1", "wait": "Abstract", "steps": [{ "drag": "The sentence that is selected with the mouse." }] }
  }
}
```

| Field | What it is |
|---|---|
| `base` | The address of the app. Public pages work too: `"https://example.com"`. |
| `start` | The command that starts the app. The tool starts it if nothing answers at `base`, and stops it again. **Do not start a server yourself in the same terminal; it would block you.** |
| `folder` | The folder in which `start` runs. |
| `width` | How wide the browser window is. **Smaller is bigger:** 900 to 1020 keeps the text readable in the film, 1400 makes it tiny. The tool tells you when the text gets too small. |
| `dark` | `true` for the app's dark design. |
| `hide` | CSS selectors of things nobody should see: cookie banners, chat bubbles. `[".cookie-banner"]` |
| `allow` | Texts that look private but may be shown. |

A screen:

| Field | What it is |
|---|---|
| `open` | The page, seen from `base`. |
| `wait` | A text that is on the finished page, or a number of seconds. Give a text whenever you can. |
| `before` | What happens before the first picture: `[{"click": "Sign in"}, {"fill": ["Search", "bread"]}, {"press": "Enter"}, {"open": "/other"}, {"scroll": 400}]`. Each may have its own `wait`. |
| `steps` | What the viewer sees happening: up to three `click`s, or one `drag`, or one `scroll`. |
| `width`, `dark`, `hide` | As above, for this screen only. |

`click`, `drag` and `fill` find things by the text one can read on them, exactly as it is written. If a thing has no text, use a CSS selector: `"click": "css=button.menu"`.

- **click** takes the picture before, the picture with the pointer above it, and the picture after. If a panel opens at the right side, the film slides it in. If the click leads to another page, that page is the picture after. If the thing stands further down, the page is scrolled there before the first picture.
- **drag** selects a sentence with the mouse. It needs an app that marks selected text.
- **scroll** stands alone. The number is how many pixels the page moves up; 400 to 900 is good.

**Pictures you already have** (a desktop app, a phone app, a design):

```json
"screens": {
  "window": { "image": "window.png" },
  "after":  { "image": "window.png", "click": [0.72, 0.31], "then": "window-after.png" },
  "phone":  { "image": "phone.png", "phone": true }
}
```

Use large pictures, at least 2000 pixels wide, 16:10. `click` is a place as shares of width and height. `phone` stands an upright picture on a plain ground. `top` (0 to 1) chooses the part of a picture that is too tall.

**Before and after** (for programs that change pictures): `"pictures": [["before-1.png", "after-1.png"], ["before-2.png", "after-2.png"]]`, 2 to 8 pairs, cut square.

**An app that needs a sign-in:** `npm run shots -- login` opens a browser window; the person signs in and closes it. The session stays in `.login.json` in this folder. Never share that file, never print it.

**If it does not work**

| What you see | What to do |
|---|---|
| `"start": "..." did not bring up http://...` | Its last messages are printed. If one of them names another address, the finished command that corrects `base` stands after `or run:`. |
| `answers with error 404` | There is no such page. The pages that exist are listed; choose one of them. |
| `"..." did not appear on http://...` | `wait` is not exactly what stands on the page. The texts of the page are listed; copy one of them. |
| `"..." is not on the page` | The tool lists what can be clicked. Use one of these texts, exactly. |
| `nothing changes when ... is clicked` | The click works but nothing visible happens at once. Add `"wait": "a text that appears"` to the step. |
| `is an empty page` | The picture was taken too early. Add `wait`. |
| `most of its text is ... hard to read` | Set the smaller `width` it suggests, and take the picture again. |
| `the right 38 % of the picture are empty` | The same: set the `width` it suggests. (Where nothing is clicked and nothing gets lost, the tool makes the page narrower by itself.) |

## Look at every picture

Open each file in `public/web/` before you go on. Is it the right page? Is it finished loading? Is there a cookie banner, a test name, an error message, someone's face or address? What is wrong here is wrong in the film.
