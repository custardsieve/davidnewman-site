// url=https://www.figma.com/design/AANwXVvkx8QTnr0MPo6pvw/Website-2.0?node-id=1-2
// source=assets/css/styles.css
// component=.link
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.findText('link').textContent
const variant = instance.getEnum('Variant', {
  'Primary': 'link--primary',
  'Secondary': 'link--secondary',
  'Tertiary': 'link--tertiary',
})
// Hover is a CSS state, so it renders the same markup as Enabled
const state = instance.getEnum('State', {
  'Enabled': 'enabled',
  'Hover': 'enabled',
  'Active': 'active',
  'Un-active': 'unactive',
  'Disabled': 'disabled',
})

let attrs = 'href="#"'
let extraClass = ''
if (state === 'active') attrs = 'href="#" aria-current="page"'
if (state === 'unactive') extraClass = ' link--unactive'
if (state === 'disabled') attrs = 'aria-disabled="true"'

export default {
  example: figma.code`<a class="link ${variant}${extraClass}" ${attrs}>${label}</a>`,
  id: 'link',
  metadata: { nestable: true },
}
