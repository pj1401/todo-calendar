import m from 'mithril'
import { DateUtil, getFirstDayOfMonth, getMonthDays } from '@pj1401/date-utils'
import { Day } from './index.js'
import TaskModel from '../models/TaskModel.js'
import { TaskActions } from '../types/taskActions.js'
import { InfoPanel } from '../models/Info.js'

interface MonthAttrs {
  tasks: TaskModel[]
  year: number
  month: number
  actions: TaskActions
  info: InfoPanel
}

export class Month implements m.ClassComponent<MonthAttrs> {
  #dateUtil = new DateUtil()

  #getStartColumn = (year: number, month: number): number => {
    // Add 1 to get the correct grid-column-start value.
    // The value should not be 0 for the grid to display correctly.
    return this.#dateUtil.toMondayBasedDayOfWeek(getFirstDayOfMonth(year, month)) + 1
  }

  #isStartDay = (index: number, startColumn: number): number | undefined => {
    return index === 0 ? startColumn : undefined
  }

  view ({ attrs: { tasks, year, month, actions, info } }: m.CVnode<MonthAttrs>): m.Children {
    return m('div', { class: 'month' },
      this.#displayDays({ tasks, year, month, actions, info }),
    )
  }

  #displayDays ({ tasks, year, month, actions, info }: MonthAttrs) {
    const days = getMonthDays(year, month)
    const startColumn = this.#getStartColumn(year, month)
    return days.map((day, i) => this.#displayDay(
      day,
      this.#isStartDay(i, startColumn),
      { tasks, year, month, actions, info },
    ))
  }

  #displayDay (day: number, isStartDay: number | undefined, { tasks, year, month, actions, info }: MonthAttrs) {
    return m(Day, {
      day,
      startColumn: isStartDay,
      tasks: tasks.filter((task) => task.isOnDay(year, month, day)),
      actions,
      info,
    })
  }
}
