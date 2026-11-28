// The cats. Photos are from Wikimedia Commons; licences and authors are listed per cat.
// All positions are in image coordinates from 0 to 1 (x right, y down).
//   body:  ellipses [cx, cy, rx, ry] covering the cat. The fur only moves inside these.
//          The first one is the main body (used for breathing).
//   head:  [cx, cy, r] with r as a fraction of image height. Petting here makes the head push into your hand.
//   grain: head-to-tail direction [x, y]. Stroking this way makes the cat happier.
//   view:  [x, y, w, h] part of the photo that should stay on screen.
//   fur:   point shown in the round swatch, furZoom: how far the swatch zooms in.
window.CATS_DATA = [
  {
    id: 'black', name: 'Black', src: 'cats/black.jpg', aspect: 1280 / 960,
    body: [[0.40, 0.49, 0.34, 0.24], [0.71, 0.66, 0.12, 0.18], [0.04, 0.38, 0.05, 0.12]],
    head: [0.71, 0.65, 0.16], grain: [-1, 0],
    view: [0, 0.2, 0.82, 0.68], fur: [0.45, 0.40], furZoom: 4,
    author: 'Cassowary0508', license: 'public domain',
    page: 'https://commons.wikimedia.org/wiki/File:Fat_black_cat_from_above.jpg',
  },
  {
    id: 'calico', name: 'Calico', src: 'cats/calico.jpg', aspect: 640 / 386,
    body: [[0.48, 0.50, 0.43, 0.40], [0.84, 0.46, 0.12, 0.25]],
    head: [0.84, 0.46, 0.17], grain: [-1, 0],
    view: [0.04, 0.06, 0.92, 0.88], fur: [0.50, 0.50], furZoom: 3,
    author: 'Nzrst1jx', license: 'CC BY 3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Mike_neko_TOP_VIEW.jpg',
  },
  {
    id: 'tuxedo', name: 'Tuxedo', src: 'cats/tuxedo.jpg', aspect: 1280 / 960,
    body: [[0.51, 0.525, 0.17, 0.15], [0.27, 0.52, 0.08, 0.10], [0.79, 0.50, 0.14, 0.045]],
    head: [0.27, 0.52, 0.10], grain: [1, 0],
    view: [0.17, 0.30, 0.79, 0.40], fur: [0.40, 0.45], furZoom: 7,
    author: 'AnatGutman', license: 'CC0',
    page: 'https://commons.wikimedia.org/wiki/File:Black_and_white_cat_from_top.jpg',
  },
  {
    id: 'tabby', name: 'Tabby', src: 'cats/bench.jpg', aspect: 1280 / 1707,
    body: [[0.53, 0.70, 0.21, 0.15], [0.53, 0.47, 0.17, 0.12]],
    head: [0.53, 0.48, 0.13], grain: [0, 1],
    view: [0.20, 0.33, 0.60, 0.55], fur: [0.55, 0.75], furZoom: 6,
    author: 'Federica Diliberto', license: 'CC0',
    page: 'https://commons.wikimedia.org/wiki/File:Cat_on_a_bench_from_above_(Unsplash).jpg',
  },
  {
    id: 'basket', name: 'Gray tabby', src: 'cats/basket.jpg', aspect: 1280 / 960,
    body: [[0.64, 0.45, 0.24, 0.24], [0.41, 0.62, 0.11, 0.15], [0.60, 0.13, 0.15, 0.06]],
    head: [0.41, 0.61, 0.15], grain: [0.89, -0.46],
    view: [0.15, 0.05, 0.75, 0.80], fur: [0.70, 0.40], furZoom: 5,
    author: 'TWFHCOM', license: 'CC BY-SA 3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Cat_in_Laundry_Basket.jpg',
  },
];
