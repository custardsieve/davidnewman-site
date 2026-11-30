// url=https://www.figma.com/design/AANwXVvkx8QTnr0MPo6pvw/Website-2.0?node-id=71-13242
// source=work/atlassian/index.html
// component=.cs (case study hero)
// "Desktop -> Mobile" is handled by CSS breakpoints, so both variants use the same markup.
import figma from 'figma'
const instance = figma.selectedInstance

const section = instance.getString('Section')
const page = instance.getString('Page')
const title = instance.getString('Title')
const description = instance.getString('Description')
const role = instance.getString('Role')
const company = instance.getString('Company')
// One service per line in Figma → <br> between them in the <dd>
const services = instance.getString('Services').split(/\n|\s{2,}/).filter(Boolean).join('<br>')

export default {
  example: figma.code`<header class="container cs">
  <div class="cs-hero">
    <p class="eyebrow"><a href="../../work/">${section}</a> / ${page}</p>
    <div class="cs-hero__title">
      <h1 class="title">${title}</h1>
      <p class="lead subtle">${description}</p>
    </div>
    <dl class="cs-meta">
      <div>
        <dt>Role</dt>
        <dd>${role}</dd>
        <dt>Company</dt>
        <dd>${company}</dd>
      </div>
      <div>
        <dt>Services</dt>
        <dd>${services}</dd>
      </div>
    </dl>
  </div>
</header>
<div class="cs-cover parallax"><img src="../../assets/img/<project>/cover.jpg" alt="${company} — ${title}" fetchpriority="high"></div>`,
  id: 'case-study-hero',
  metadata: { nestable: false },
}
