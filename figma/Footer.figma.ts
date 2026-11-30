// url=https://www.figma.com/design/AANwXVvkx8QTnr0MPo6pvw/Website-2.0?node-id=78-15909
// source=index.html
// component=.site-footer
// "Desktop -> Mobile" is handled by CSS breakpoints, so both variants use the same markup.
// Mark the current page's project with aria-current="page". main.js fills in the year.
import figma from 'figma'

export default {
  example: figma.code`<footer class="site-footer">
  <div class="container site-footer__inner">
    <p class="site-footer__hello">Say hello …</p>
    <div class="site-footer__group site-footer__contact">
      <h2 class="site-footer__heading">Contact</h2>
      <ul class="site-footer__links">
        <li><a href="https://www.linkedin.com/in/YOUR-PROFILE/" rel="me noopener">LinkedIn</a></li>
        <li><a href="mailto:hello@davidnewman.com.au">hello@davidnewman.com.au</a></li>
        <li><a href="tel:+61435077598">0435 077 598</a></li>
      </ul>
    </div>
    <div class="site-footer__group site-footer__projects">
      <h2 class="site-footer__heading">Projects</h2>
      <ul class="site-footer__links">
        <li><a href="./work/rio-tinto/">Mobile frontline app</a></li>
        <li><a href="./work/atlassian/">Jira core invites</a></li>
        <li><a href="./work/proptrack/">Property valuations platform</a></li>
        <li><a href="./work/swinburne/">Swinburne student experience</a></li>
        <li><a href="./work/officeworks/">Banner blindness research</a></li>
      </ul>
    </div>
    <p class="site-footer__copy">© <span data-year>2026</span> David Newman. All rights reserved.</p>
  </div>
</footer>`,
  id: 'footer',
  metadata: { nestable: false },
}
