import m from 'mithril'

interface ModalAttrs {
  message: string
  confirmBtnText: string
  onConfirm: () => void
  onCancel: () => void
}

export class Modal implements m.ClassComponent<ModalAttrs> {
  view ({ attrs: { message, confirmBtnText, onConfirm, onCancel } }: m.CVnode<ModalAttrs>): m.Children {
    return m('div', { class: 'modal' },
      this.#displayMessage(message),
      this.#displayBtnRow(confirmBtnText, onConfirm, onCancel),
    )
  }

  #displayMessage (message: string) {
    return m('span', message)
  }

  #displayBtnRow (confirmBtnText: string, onConfirm: () => void, onCancel: () => void) {
    return m('div',
      m('button', { onclick: onConfirm }, confirmBtnText),
      m('button', { onclick: onCancel }, 'Cancel'),
    )
  }
}
