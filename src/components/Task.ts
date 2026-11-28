import m from 'mithril'
import TaskModel from '../models/TaskModel.js'
import { TaskInfo } from './index.js'
import { InfoPanel } from '../models/Info.js'
import { TaskActions } from '../types/taskActions.js'

interface TaskAttrs {
  task: TaskModel
  actions: TaskActions
  info: InfoPanel
}

export class Task implements m.ClassComponent<TaskAttrs> {
  view ({ attrs: { task, actions, info } }: m.CVnode<TaskAttrs>): m.Children {
    const isInfoOpen = info.isInfoOpen(task.id)
    return m('div', { class: 'task' },
      this.#displayTask(task, actions),
      this.#displayInfoBtn(task, info),
      this.#displayTaskInfo(isInfoOpen, { task, actions, info }),
    )
  }

  #displayTask (task: TaskModel, actions: TaskActions) {
    return m('div', { class: 'task-label' },
      m('input', {
        type: 'checkbox',
        checked: task.completed,
        id: `task-${task.id}`,
        onchange: () => actions.toggle(task.id),
      }),
      m('label', { for: `task-${task.id}` }, task.title),
    )
  }

  #displayInfoBtn (task: TaskModel, info: InfoPanel) {
    return m('button', {
      class: 'open-task-info-btn',
      onclick: () => info.open(task.id),
      ariaLabel: 'See ToDo info',
    }, '...')
  }

  #displayTaskInfo (isInfoOpen: boolean, { task, actions, info }: TaskAttrs) {
    return isInfoOpen && m(TaskInfo, {
      task,
      onClose: () => info.close(),
      onDelete: () => actions.delete(task.id),
    })
  }
}
