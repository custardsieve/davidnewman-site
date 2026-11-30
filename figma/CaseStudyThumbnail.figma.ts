// url=https://www.figma.com/design/AANwXVvkx8QTnr0MPo6pvw/Website-2.0?node-id=71-14875
// source=index.html
// component=.work-row
// "Desktop -> Mobile" is handled by CSS breakpoints, so both variants use the same markup.
// The site shows the final year only (Date to); Date From is kept for reference in the comment.
import figma from 'figma'
const instance = figma.selectedInstance

const dateFrom = instance.getString('Date From')
const dateTo = instance.getString('Date to')
const company = instance.getString('Company')
const caseStudy = instance.getString('Case Study content')
const skills = instance.getString('Skills')

export default {
  example: figma.code`<!-- ${dateFrom}–${dateTo} -->
<a class="work-row reveal" href="./work/<project>/">
  <p class="work-row__year">${dateTo}</p>
  <div class="work-row__field work-row__company"><span class="eyebrow">Company</span><span class="work-row__value">${company}</span></div>
  <div class="work-row__field work-row__case"><span class="eyebrow">Case study</span><span class="work-row__text">${caseStudy}</span></div>
  <div class="work-row__field work-row__skills"><span class="eyebrow">Skills</span><span class="work-row__text">${skills}</span></div>
  <span class="work-row__view eyebrow" aria-hidden="true">View</span>
  <div class="work-row__media parallax"><img class="parallax__media" src="./assets/img/<project>/cover.jpg" alt="${company} — ${caseStudy}" loading="lazy" decoding="async"></div>
  <span class="work-row__plus" aria-hidden="true"></span>
</a>`,
  id: 'case-study-thumbnail',
  metadata: { nestable: true },
}
