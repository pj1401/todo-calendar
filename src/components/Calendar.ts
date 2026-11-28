import m from 'mithril'
import { Month } from './Month.js'
import { Header } from './Header.js'
import TaskModel from '../models/TaskModel.js'
import { MonthSelector } from './MonthSelector.js'
import { YearSelector } from './YearSelector.js'
import { InfoPanel } from '../models/Info.js'
import { TaskActions } from '../types/taskActions.js'

interface CalendarAttrs {
  tasks: TaskModel[]
  actions: TaskActions
  info: InfoPanel
}

export class Calendar implements m.ClassComponent<CalendarAttrs> {
  #now = new Date()
  #year = this.#now.getFullYear()
  #month = this.#now.getMonth()

  get year (): number { return this.#year }
  get month (): number { return this.#month }

  /**
   * Set new values for year and month.
   * @param {number} newYear The new value of year.
   * @param {number} newMonth The new value of month.
   */
  setDate = (newYear: number, newMonth: number) => {
    // Use Date constructor to normalise out-of-range values.
    // Month indexes outside of range 0-11 changes the year value.
    const newDate = new Date(newYear, newMonth, 1)
    this.#year = newDate.getFullYear()
    this.#month = newDate.getMonth()
  }

  /**
   * Called when the component is rendered.
   * @param {m.CVnode<CalendarAttrs>} vnode input vnode.
   * @returns {m.Children} Child vnodes.
   */
  view ({ attrs: { tasks, actions, info }}: m.CVnode<CalendarAttrs>): m.Children {
    return m('div', { class: 'calendar' },
      this.#displayDateSelectors(info),
      this.#displayHeader(),
      this.#displayMonth({ tasks, actions, info }),
    )
  }

  #displayDateSelectors (info: InfoPanel) {
    /**
     * Handler for updating the Month view.
     * @param {number} newYear The new value of year.
     * @param {number} newMonth The new value of month.
     */
    const changeDate = (newYear: number, newMonth: number) => {
      this.setDate(newYear, newMonth)
      info.close()
    }
    return m('div', { class: 'selectors' },
      m(MonthSelector, { month: this.month, onChange: (newMonth) => changeDate(this.year, newMonth) }),
      m(YearSelector, { year: this.year, onChange: (newYear) => changeDate(newYear, this.month) }),
    )
  }

  #displayHeader () {
    return m(Header)
  }

  #displayMonth ({ tasks, actions, info }: CalendarAttrs) {
    return m(Month, {
      tasks,
      year: this.year,
      month: this.month,
      actions,
      info,
    })
  }
}
