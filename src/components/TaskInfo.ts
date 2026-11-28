import m from 'mithril'
import TaskModel from '../models/TaskModel.js'

interface TaskInfoAttrs {
  task: TaskModel
  onClose: () => void
  onDelete: () => void
}

export class TaskInfo implements m.ClassComponent<TaskInfoAttrs> {
  view ({ attrs: { task, onClose, onDelete } }: m.CVnode<TaskInfoAttrs>): m.Children {
    return m('div', { class: 'task-info' },
      this.#displayCloseBtn(onClose),
      this.#displayInfoContent(task),
      this.#displayBtnRow(onDelete),
    )
  }

  #displayCloseBtn (onClose: () => void) {
    return m('div', { class: 'task-info-btn-row' },
      m('button', {
        class: 'close-task-info-btn',
        onclick: onClose,
        ariaLabel: 'Close ToDo info',
      }, 'X'),
    )
  }

  #displayInfoContent (task: TaskModel) {
    return m('div', { class: 'task-info-content' },
      m('span', task.title),
      m('span', task.getDateString()),
      m('span', task.getWordCountInfo()),
    )
  }

  #displayBtnRow (onDelete: () => void) {
    return m('div', { class: 'task-info-btn-row' },
      m('button', { onclick: onDelete }, 'Delete'),
    )
  }
}
