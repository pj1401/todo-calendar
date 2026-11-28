import m from 'mithril'

interface YearSelectorAttrs {
  year: number
  onChange: (month: number) => void
}

export class YearSelector implements m.ClassComponent<YearSelectorAttrs> {
  /**
   * Called when the component is rendered.
   * @param {m.CVnode<YearSelectorAttrs>} vnode input vnode.
   * @returns {m.Children} Child vnodes.
   */
  view ({ attrs: { year, onChange } }: m.CVnode<YearSelectorAttrs>): m.Children {
    return m('div', { class: 'month-selector' },
      this.#displayPreviousBtn({ year, onChange }),
      this.#displayYear(year),
      this.#displayNextBtn({ year, onChange }),
    )
  }

  #displayPreviousBtn ({ year, onChange }: YearSelectorAttrs) {
    return m('button', { onclick: () => onChange(year - 1), ariaLabel: 'Previous year' }, '<')
  }

  #displayYear (year: number) {
    return m('span', `${year}`)
  }

  #displayNextBtn ({ year, onChange }: YearSelectorAttrs) {
    return m('button', { onclick: () => onChange(year + 1), ariaLabel: 'Next year' }, '>')
  }
}
