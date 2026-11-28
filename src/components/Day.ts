import m from 'mithril'
import TaskModel from '../models/TaskModel.js'
import { Task } from './index.js'
import { TaskActions } from '../types/taskActions.js'
import { InfoPanel } from '../models/Info.js'

interface DayAttrs {
  day: number
  startColumn?: number
  tasks: TaskModel[]
  actions: TaskActions
  info: InfoPanel
}

export class Day implements m.ClassComponent<DayAttrs> {
  view ({ attrs: { day, startColumn, tasks, actions, info } }: m.CVnode<DayAttrs>): m.Children {
    return m('div', {
      class: 'day',
      style: startColumn ? { gridColumnStart: startColumn } : undefined,
    },
    this.#displayDay(day),
    this.#displayTasks(tasks, actions, info),
    )
  }

  #displayDay (day: number) {
    return m('span', day)
  }

  #displayTasks (tasks: TaskModel[], actions: TaskActions, info: InfoPanel) {
    return tasks.map((task) =>
      m(Task, {
        key: task.id,
        task,
        actions,
        info,
      }),
    )
  }
}
