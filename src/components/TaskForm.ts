import m from 'mithril'
import ToDo from '../models/ToDo.js'

interface TaskFormAttrs {
  onAdd: (title: string, date: string) => void | Promise<void>
}

export class TaskForm implements m.ClassComponent<TaskFormAttrs> {
  /**
   * Called when the component is rendered.
   * @param {m.CVnode<TaskFormAttrs>} vnode input vnode.
   * @returns {m.Children} Child vnodes.
   */
  view ({ attrs: { onAdd } }: m.CVnode<TaskFormAttrs>): m.Children {
    return m('div', { class: 'task-form' },
      this.#displayTitleInput(),
      this.#displayDateInput(),
      this.#displaySubmitButton(onAdd),
    )
  }

  #displayTitleInput () {
    return m('input', { type: 'text', id: 'new-todo', placeholder: 'New ToDo', value: ToDo.task,
      oninput: (event: InputEvent) => {
        // TypeScript requires that the type of event.target is known.
        const value = (event.target as HTMLInputElement).value

        ToDo.setTask(value)
      } })
  }

  #displayDateInput () {
    return m('input', { type: 'date', id: 'new-todo-date', value: ToDo.date,
      oninput: (event: InputEvent) => {
        const value = (event.target as HTMLInputElement).value
        ToDo.setDate(value)
      } })
  }

  #displaySubmitButton (onAdd: (title: string, date: string) => void | Promise<void>) {
    return m('button', { type: 'button', id: 'new-todo-done-btn', disabled: !ToDo.canSubmit(),
      onclick: async () => {
        await onAdd(ToDo.task, ToDo.date)
        ToDo.reset()
      } }, 'Done')
  }
}
