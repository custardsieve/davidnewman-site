// url=https://www.figma.com/design/AANwXVvkx8QTnr0MPo6pvw/Website-2.0?node-id=77-15608
// source=work/atlassian/index.html
// component=.gallery--scroll
// Goes last inside a .cs-section. main.js pins it and scrolls it sideways on desktop;
// on phones it becomes a swipeable row. Direction: gallery--left-to-right | gallery--right-to-left.
// "Desktop -> Mobile" is handled by CSS breakpoints, so both variants use the same markup.
import figma from 'figma'

export default {
  example: figma.code`<div class="gallery gallery--contain gallery--scroll gallery--left-to-right">
  <img src="../../assets/img/<project>/image-1.jpg" alt="" loading="lazy" decoding="async">
  <img src="../../assets/img/<project>/image-2.jpg" alt="" loading="lazy" decoding="async">
  <img src="../../assets/img/<project>/image-3.jpg" alt="" loading="lazy" decoding="async">
</div>`,
  id: 'image-carousel',
  metadata: { nestable: true },
}
