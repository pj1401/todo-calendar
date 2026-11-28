import m from 'mithril'
import { weekdays } from '../util/calendar.js'

export class Header implements m.ClassComponent {
  view () {
    return m('div', { class: 'header' },
      this.#displayWeekdays(),
    )
  }

  #displayWeekdays () {
    return weekdays.map((weekday) => m('span', weekday.slice(0, 3)))
  }
}
