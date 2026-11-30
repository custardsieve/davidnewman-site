// url=https://www.figma.com/design/AANwXVvkx8QTnr0MPo6pvw/Website-2.0?node-id=74-14949
// source=work/atlassian/index.html
// component=.cs-section
// One <section> per Space. The Problem / Solution / Outcomes switch is NOT repeated per section:
// the page has a single sticky nav.cs-switch before .cs-sections (see work/atlassian/index.html).
// "Desktop -> Mobile" is handled by CSS breakpoints, so both variants use the same markup.
import figma from 'figma'
const instance = figma.selectedInstance

const space = instance.getEnum('Space', {
  'Problem': 'problem',
  'Solution': 'solution',
  'Outcomes': 'outcomes',
})

// Body copy: first line is the heading, the rest are paragraphs
const bodyLayer = instance.findLayers((n) => n.type === 'TEXT' && /^The (challenge|solution|outcome)/.test(n.name))[0]
const lines = bodyLayer ? bodyLayer.textContent.split('\n').filter(Boolean) : ['Heading', 'Paragraph']
const heading = lines[0]
const paragraphs = lines.slice(1).map((p) => '<p>' + p + '</p>').join('\n        ')

// Process list: "(1) Step - Description (2) Step - Description …"
const processLayer = instance.findLayers((n) => n.type === 'TEXT' && /^\(\d\)/.test(n.name))[0]
let processItems = ''
let start = 1
if (processLayer) {
  const steps = processLayer.textContent.split(/\((\d)\)\s*/).filter((s) => s.trim())
  // steps alternates [number, text, number, text …]
  start = Number(steps[0])
  for (let i = 0; i < steps.length; i += 2) {
    const [name, ...rest] = steps[i + 1].trim().split(' - ')
    processItems += '\n          <li><span class="process__step">' + name + '</span> - ' + rest.join(' - ') + '</li>'
  }
}

// Metrics (Outcomes): each Metric instance renders through its own template
const metrics = instance.findLayers((n) => n.type === 'INSTANCE' && n.name === 'Metric')
const m0 = metrics[0] && metrics[0].type === 'INSTANCE' ? metrics[0].executeTemplate().example : ''
const m1 = metrics[1] && metrics[1].type === 'INSTANCE' ? metrics[1].executeTemplate().example : ''
const m2 = metrics[2] && metrics[2].type === 'INSTANCE' ? metrics[2].executeTemplate().example : ''

const aside = space === 'outcomes'
  ? figma.code`<div class="cs-section__aside cs-section__aside--narrow">
      <h3 class="eyebrow">Metrics</h3>
      <div class="metrics metrics--stack">
        ${m0}
        ${m1}
        ${m2}
      </div>
    </div>`
  : figma.code`<div class="cs-section__aside">
      <h3 class="eyebrow">Process ≈</h3>
      <ol class="process"${start > 1 ? ' start="' + start + '"' : ''}>${processItems}
      </ol>
    </div>`

export default {
  example: figma.code`<section class="cs-section cs-section--full" id="${space}" aria-labelledby="${space}-h">
  <div class="cs-section__body">
    <h2 id="${space}-h" class="title">${heading}</h2>
    <div class="prose">
        ${paragraphs}
    </div>
  </div>
  ${aside}
  <!-- optional: Image Carousel (figma/ImageCarousel.figma.ts) -->
</section>`,
  id: 'case-study-space',
  metadata: { nestable: false },
}
