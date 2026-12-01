import m from 'mithril'
import { DateUtil } from '@pj1401/date-utils'

interface MonthSelectorAttrs {
  month: number
  onChange: (month: number) => void
}

export class MonthSelector implements m.ClassComponent<MonthSelectorAttrs> {
  #dateUtil = new DateUtil()
  #months = this.#dateUtil.getMonthNames('en-GB')

  /**
   * Called when the component is rendered.
   * @param {m.CVnode<MonthSelectorAttrs>} vnode input vnode.
   * @returns {m.Children} Child vnodes.
   */
  view ({ attrs: { month, onChange } }: m.CVnode<MonthSelectorAttrs>): m.Children {
    return m('div', { class: 'month-selector' },
      this.#displayPreviousBtn({ month, onChange }),
      this.#displayMonth(month),
      this.#displayNextBtn({ month, onChange }),
    )
  }

  #displayPreviousBtn ({ month, onChange }: MonthSelectorAttrs) {
    return m('button', { onclick: () => onChange(month - 1), ariaLabel: 'Previous month' }, '<')
  }

  #displayMonth (month: number) {
    return m('span', `${this.#months[month]}`)
  }

  #displayNextBtn ({ month, onChange }: MonthSelectorAttrs) {
    return m('button', { onclick: () => onChange(month + 1), ariaLabel: 'Next month' }, '>')
  }
}
