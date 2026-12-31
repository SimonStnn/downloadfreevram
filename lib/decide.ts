import type { Gpu, System } from "./hardware";

export const GB_PER_CHIP = 8;
export const CHIP_COUNT = 16;
// Our own safety margin: RAM that is always left for the system itself.
const RAM_FOR_SYSTEM = 8;

export type Order = { amount: number; gpu: Gpu; system: System; ram: number };

type Fault = {
  title: string;
  code: string;
  joke: string;
  truth: string;
  offerLinux?: boolean;
};

export type Outcome =
  | ({ kind: "fault" } & Fault)
  | { kind: "already"; title: string; text: string }
  | { kind: "commands"; amount: number };

const FAULTS: Record<Exclude<Gpu, "apu"> | "windows" | "otherSystem", Fault> = {
  nvidia: {
    title: "Download blocked by a leather jacket",
    code: "Error 0x5070: customer has not bought the bigger one",
    joke: "Your card received the VRAM, checked the price list and sent it back.",
    truth: "The real reason: the memory is soldered to the card. A smaller model or lower texture settings will help. We won't.",
  },
  radeon: {
    title: "Your Radeon is too honest",
    code: "Error 0x7900: memory already as advertised",
    joke: "We offered it more VRAM. It said it was fine with what it had.",
    truth: "The real reason: the commands on this site are for Ryzen AI chips with RDNA 3.5 graphics. A separate card has a fixed amount of memory.",
  },
  intel: {
    title: "VRAM delivered to the wrong department",
    code: "Error 0x14nm: please try again next generation",
    joke: "Your graphics signed for the package, then asked what VRAM was.",
    truth: "The real reason: Intel's built-in graphics already borrow system RAM, and its separate cards have a fixed amount. We have no command for either.",
  },
  apple: {
    title: "This VRAM requires an adapter",
    code: "Error 0xF00D: thinking differently",
    joke: "The download fits, but only through a $79 cable.",
    truth: "The real reason: on Apple silicon the processor and graphics already share one pool of memory. The size was settled at checkout.",
  },
  unknown: {
    title: "Fan detected, graphics card not found",
    code: "Error 0x404: GPU may be a toaster",
    joke: "We sent the VRAM to the thing with the fan. It is now slightly warmer.",
    truth: "To try again, pick your graphics from the list. On Linux, lspci shows what you have. On Windows, look in Task Manager under Performance.",
  },
  windows: {
    title: "Windows is updating your VRAM. Please don't turn off your computer",
    code: "Error 0x80070057: 3% complete since Tuesday",
    joke: "Your chip can do this. Your operating system would like to restart first.",
    truth: "The commands on this site are for Linux. Some Ryzen AI computers have a similar setting on Windows: look for Variable Graphics Memory in AMD Software.",
    offerLinux: true,
  },
  otherSystem: {
    title: "We don't deliver to this address",
    code: "Error 0xB16B00: unknown operating system",
    joke: "Our courier drove past your computer twice and went home.",
    truth: "The commands on this site only work on Linux.",
    offerLinux: true,
  },
};

export function decide({ amount, gpu, system, ram }: Order): Outcome {
  if (gpu !== "apu") return { kind: "fault", ...FAULTS[gpu] };
  if (system === "windows") return { kind: "fault", ...FAULTS.windows };
  if (system !== "linux") return { kind: "fault", ...FAULTS.otherSystem };

  if (!Number.isInteger(ram) || ram < 1) {
    return {
      kind: "fault",
      title: "How much RAM do you have?",
      code: "Error 0x0: that is not a number of gigabytes",
      joke: "We need to know how much there is before we give it back to you.",
      truth: "Enter the RAM in this computer as a whole number. The command free -h shows it.",
    };
  }
  if (amount > ram - RAM_FOR_SYSTEM) {
    return {
      kind: "fault",
      title: "You can't download more memory than you own",
      code: "Error 0xDEADBEEF: physics",
      joke: "We know. We were surprised too.",
      truth: `This VRAM comes out of your ${ram} GB of RAM, and we leave ${RAM_FOR_SYSTEM} GB for the rest of the system. ` +
        (ram - RAM_FOR_SYSTEM >= GB_PER_CHIP
          ? `Ask for ${Math.floor((ram - RAM_FOR_SYSTEM) / GB_PER_CHIP) * GB_PER_CHIP} GB or less.`
          : "There is nothing left to share."),
    };
  }
  // Linux already lets the GPU use about half of the RAM. Setting less would lower it.
  if (amount <= ram / 2) {
    return {
      kind: "already",
      title: "Fastest download ever: you already have it",
      text: `Linux lets your graphics use about half of your RAM by default, so roughly ${Math.floor(ram / 2)} GB is already yours. Ask for more than that to get a command. Asking for less would only take some away.`,
    };
  }
  return { kind: "commands", amount };
}
