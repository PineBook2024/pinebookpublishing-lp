// Shared cover images used by the publishing offer and new landing page.
export const bookCoverPaths = [
  "/brand-img/new-lp/book-covers/B&NPB 2.jpg",
  "/brand-img/new-lp/book-covers/Chhavyvann So 2-01.jpg",
  "/brand-img/new-lp/book-covers/Christopher Allen PB.jpg",
  "/brand-img/new-lp/book-covers/Hosea James Givan Paperback.jpg",
  "/brand-img/new-lp/book-covers/Jean Bosco N.jpg",
  "/brand-img/new-lp/book-covers/Jerimy Des Paperback.jpg",
  "/brand-img/new-lp/book-covers/Jerry Schaffe LULU PB.jpg",
  "/brand-img/new-lp/book-covers/Katie Loftis (Book 2) PB 2.jpg",
  "/brand-img/new-lp/book-covers/Kyle Climer 4.jpg",
  "/brand-img/new-lp/book-covers/Leslie Sundahl-Vick PB.jpg",
  "/brand-img/new-lp/book-covers/Max Miller Paper back Amazon-01.jpg",
  "/brand-img/new-lp/book-covers/Odell Furtick Paperback 2.jpg",
  "/brand-img/new-lp/book-covers/PAPERBACK-4.jpg",
  "/brand-img/new-lp/book-covers/PAPERBACK_2.jpg",
  "/brand-img/new-lp/book-covers/PAPERBACK_6.000x9.jpg",
  "/brand-img/new-lp/book-covers/Reginald Wade PB B&N.jpg",
  "/brand-img/new-lp/book-covers/Sandee Juicey Gordon Paperback-2.jpg",
  "/brand-img/new-lp/book-covers/Sonya Miranda 2_Front Cover copy 5.jpg",
  "/brand-img/new-lp/book-covers/Stewart BC 8.jpg",
  "/brand-img/new-lp/book-covers/Theodore A Anderson Paperback B&N.jpg",
  "/brand-img/new-lp/book-covers/Time & The River 7.jpg",
  "/brand-img/new-lp/book-covers/Unique Moore Part 1- Paperback.jpg",
  "/brand-img/new-lp/book-covers/Zulfi PB.jpg",
  "/brand-img/PB-cover-portrait.jpg",
  "/brand-img/new-lp/book-covers/new-book-covers/1.jpg",
  ...Array.from({ length: 98 }, (_, index) => {
    const imageNumber = index + 2;
    const extension = { 14: "png", 33: "webp" }[imageNumber] || "jpg";

    return `/brand-img/new-lp/book-covers/new-book-covers/${imageNumber}.${extension}`;
  }),
];
