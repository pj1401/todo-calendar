import m from 'mithril'
import { DateUtil } from '@pj1401/date-utils'

export class Header implements m.ClassComponent {
  #dateUtil = new DateUtil()
  #daysOfWeek = this.#dateUtil.getDayOfWeekNames('en-GB', 'short')

  view () {
    return m('div', { class: 'header' },
      this.#displayWeekdays(),
    )
  }

  #displayWeekdays () {
    return this.#daysOfWeek.map((day) => m('span', day))
  }
}
