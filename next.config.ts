import type { NextConfig } from "next";

const config: NextConfig = {
  // Plain files in out/, so GitHub Pages can host them.
  output: "export",
  // GitHub Pages serves the site under /downloadfreevram. The deploy workflow
  // fills this in; with a custom domain it is empty.
  basePath: process.env.PAGES_BASE_PATH || "",
};

export default config;
