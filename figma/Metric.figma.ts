// url=https://www.figma.com/design/AANwXVvkx8QTnr0MPo6pvw/Website-2.0?node-id=76-15165
// source=work/atlassian/index.html
// component=.metric
import figma from 'figma'
const instance = figma.selectedInstance

const value = instance.getString('Specific metric')
const label = instance.getString('Metric name')

export default {
  example: figma.code`<div class="metric"><span class="metric__value">${value}</span><span class="metric__label">${label}</span></div>`,
  id: 'metric',
  metadata: { nestable: true },
}
