import { defineUserConfig } from "vuepress";

import theme from "./theme.js";

export default defineUserConfig({
  base: "/recipe/",

  lang: "en-US",
  title: "Alice's Template",
  description: "A blog demo for vuepress-theme-hope",

  theme,
  head: [["link", { rel: "icon", href: "/recipe/favicon.ico" }]],

  // Enable it with pwa
  // shouldPrefetch: false,
});
