// url=https://www.figma.com/design/AANwXVvkx8QTnr0MPo6pvw/Website-2.0?node-id=71-13169
// source=index.html
// component=.site-header
// "Desktop -> Mobile" is handled by CSS breakpoints, so both variants use the same markup.
// Paths are relative to a page at the site root; add ../../ for pages under work/<project>/.
// main.js adds the theme toggle and the scroll-linked brand fold.
import figma from 'figma'

export default {
  example: figma.code`<header class="site-header">
  <div class="container site-header__inner">
    <a class="brand" href="./"><span class="brand__line">Product Design strategy</span><span class="brand__of">of</span><strong class="brand__name">David Newman</strong></a>
    <nav class="nav" aria-label="Main">
      <ul>
        <li><a href="./work/">Work</a></li>
        <li><a href="./about/">About</a></li>
        <li><a href="./contact/">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>`,
  id: 'main-nav',
  metadata: { nestable: false },
}
