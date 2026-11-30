// url=https://www.figma.com/design/AANwXVvkx8QTnr0MPo6pvw/Website-2.0?node-id=2-3
// source=assets/css/styles.css
// component=Typography (.display / .lead / .title / body / .eyebrow / .meta / icon)
import figma from 'figma'
const instance = figma.selectedInstance

const text = instance.findText('Typography').textContent
const style = instance.getEnum('class', {
  'Display': 'display',
  'Lead': 'lead',
  'Title': 'title',
  'Body': 'body',
  'Eyebrow': 'eyebrow',
  'Meta': 'meta',
  'Icon': 'icon',
})

let snippet
if (style === 'display') snippet = figma.code`<h1 class="display">${text}</h1>`
else if (style === 'lead') snippet = figma.code`<p class="lead">${text}</p>`
else if (style === 'title') snippet = figma.code`<h2 class="title">${text}</h2>`
else if (style === 'body') snippet = figma.code`<p>${text}</p>`
else if (style === 'eyebrow') snippet = figma.code`<p class="eyebrow">${text}</p>`
else if (style === 'meta') snippet = figma.code`<p class="meta">${text}</p>`
// Icons are Material Symbols in Figma; the site inlines the matching 20px SVG from assets/icons
else snippet = figma.code`<img src="/assets/icons/${text}_20px.svg" alt="" width="20" height="20">`

export default {
  example: snippet,
  id: 'typography',
  metadata: { nestable: true },
}
