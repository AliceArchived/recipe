import { sidebar } from "vuepress-theme-hope";

export default sidebar({
  "/": [
    "",
    {
      text: "菜",
      icon: "mdi:bookshelf",
      prefix: "dish/",
      link: "dish/",
      children: "structure",
    },
    {
      text: "面点",
      icon: "mdi:bookshelf",
      prefix: "pastry/",
      link: "pastry/",
      children: "structure",
    },
    {
      text: "调料",
      icon: "mdi:bookshelf",
      prefix: "ingredient/",
      link: "ingredient/",
      children: "structure",
    },
  ],
});
