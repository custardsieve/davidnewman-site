// url=https://www.figma.com/design/AANwXVvkx8QTnr0MPo6pvw/Website-2.0?node-id=78-15986
// source=work/atlassian/index.html
// component=.more-projects
// "Desktop -> Mobile" is handled by CSS breakpoints, so both variants use the same markup.
import figma from 'figma'

export default {
  example: figma.code`<section class="more-projects" aria-labelledby="more-h">
  <div class="container">
    <h2 id="more-h" class="more-projects__title"><a href="../../work/">More projects →</a></h2>
    <a class="project-card reveal" href="../../work/<project>/">
      <div class="project-card__media"><img src="../../assets/img/<project>/cover.jpg" alt="" loading="lazy" decoding="async"></div>
      <h3 class="project-card__title">Company</h3>
      <p class="project-card__meta">Case study summary.</p>
    </a>
    <a class="project-card reveal" href="../../work/<project>/">
      <div class="project-card__media"><img src="../../assets/img/<project>/cover.jpg" alt="" loading="lazy" decoding="async"></div>
      <h3 class="project-card__title">Company</h3>
      <p class="project-card__meta">Case study summary.</p>
    </a>
  </div>
</section>`,
  id: 'next-project',
  metadata: { nestable: false },
}
