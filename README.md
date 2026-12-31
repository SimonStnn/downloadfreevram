# Download free VRAM

[![Site status](https://img.shields.io/website?url=https%3A%2F%2Fsimonstnn.github.io%2Fdownloadfreevram%2F&label=site)](https://simonstnn.github.io/downloadfreevram/)
[![Deploy status](https://img.shields.io/github/actions/workflow/status/SimonStnn/downloadfreevram/deploy.yml?branch=main&label=deploy)](https://github.com/SimonStnn/downloadfreevram/actions/workflows/deploy.yml)
[![VRAM included: 0 GB](https://img.shields.io/badge/VRAM_included-0_GB-e8b93f)](#does-it-really-work)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-15191a?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript only](https://img.shields.io/badge/TypeScript-only-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MIT License](https://img.shields.io/github/license/SimonStnn/downloadfreevram)](LICENSE)

Your GPU is out of memory again. Buying a new one is expensive. Downloading more VRAM is free.

### [Get your free VRAM](https://simonstnn.github.io/downloadfreevram/)

[![The Download free VRAM site: a slider set to 48 GB next to a drawing of a graphics chip surrounded by memory chips](.github/images/screenshot.png)](https://simonstnn.github.io/downloadfreevram/)

## How it works

1. Choose how much VRAM you want, up to 128 GB.
2. Tell us which graphics and which system you have. The site makes a guess for you.
3. Press **Download VRAM** and see what arrives.

## Does it really work?

For most people, no. This is a parody. For one kind of computer, surprisingly, yes.

| Your computer | What you get |
| --- | --- |
| AMD Ryzen AI (RDNA 3.5 graphics) with Linux | Real commands that let your graphics use more memory |
| AMD Ryzen AI with Windows | An update that has been at 3% since Tuesday |
| NVIDIA | Blocked by a leather jacket |
| Another AMD Radeon | A card that is too honest to accept |
| Intel | A delivery to the wrong department |
| Apple | A request for a $79 adapter |
| No idea, it has a fan | A slightly warmer toaster |

Every joke comes with the real reason, so you might even learn something.

<details>
<summary><strong>Where does the real VRAM come from?</strong></summary>

<br>

From your own RAM. Ryzen AI chips with RDNA 3.5 graphics share memory between the processor and the graphics. By default, Linux lets the graphics use about half of it. AMD's own tool, `amd-ttm`, can raise that limit, and the site writes the command for you.

The site always leaves 8 GB for the rest of your system, and it shows the command to undo the change. The commands follow [AMD's guide](https://rocm.docs.amd.com/en/develop/how-to/system-optimization/strixhalo.html), but we haven't tested them on every computer. Read them before you run them.

</details>

## Is it safe?

- **There is nothing to download.** The site only shows text. If a site offers you a VRAM file, close it.
- **Nothing is collected.** The site guesses your graphics inside your browser and doesn't send the answer anywhere.
- **You stay in control.** Nothing changes on your computer unless you run a command yourself.

## Run it yourself

You need [Node.js](https://nodejs.org/) 20.9 or newer.

```sh
git clone https://github.com/SimonStnn/downloadfreevram.git
cd downloadfreevram
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site and reloads it when you change something |
| `npm run typecheck` | Checks the TypeScript |
| `npm run build` | Writes the finished site to `out/` |

Every push to `main` puts the site online through GitHub Pages.

## Add your own joke

Better excuses are always welcome, and it's an easy first contribution:

1. Open [`lib/decide.ts`](lib/decide.ts). All the error messages are there.
2. Change one or write a new one. Keep the `truth` line true: that's the real explanation people get.
3. Run `npm run typecheck` and open a pull request. The code is all TypeScript, so please don't add JavaScript files.

Got an idea but don't write code? [Open an issue](https://github.com/SimonStnn/downloadfreevram/issues).

## Credits

Made by Simon Stijnen and [contributors](https://github.com/SimonStnn/downloadfreevram/graphs/contributors), under the [MIT License](LICENSE).

Inspired by [download-free-ram.com](https://download-free-ram.com/) by Eduard Ilin. Not affiliated with that site, or with AMD, NVIDIA, Intel, Apple or Microsoft.
