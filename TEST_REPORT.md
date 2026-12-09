# Test Report

<!--
    Commit this file to the root of your application's GitHub repository, alongside its code.
    Every requirement listed in your README.md needs at least one test case below. Giving each
    requirement a short ID in the README (e.g. R1, R2) makes the "Requirement" column easy to fill
    in and to check.
-->

## Summary

*Briefly describe how you tested your application – manually through its interface, automatically,
or both – clearly enough that someone else could carry out the same tests. What was hardest to
test, and why?*

Answer:

**Manual tests:**

All test steps are in the linked issues.

| Test case | Requirement | Issue link |
| --------- | ----------- | ---------- |
| TC-FR1.1 Create a task | FR-1 [#8] | [#22] |
| TC-FR2.1 Schedule a task | FR-2 [#9] | [#23] |
| TC-FR3.1 Delete a task | FR-3 [#60] | [#87] |

The hardest thing about the tests is to consider the the time the tests are run. The calendar shows the current month by default.
In `TC-FR2.1` I wrote that the date should be set to `2026-12-23`. But if the tester runs the test in the future they might have to go back many months to see the added task.
I'm considering changing the test step to setting the date to, for example, `tomorrow` or `two weeks from now`.
One way to control the environment is to inject the desired date into the `Calendar` component, but I think that would be too much setup for this project.

## Test Results

**Example** (shows what filled-in rows can look like – remove this example table before
submitting):

| Test case                            | Requirement | Input                                                     | Expected outcome                                                   | Actual outcome                                                               |
| ------------------------------------ | ----------- | --------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| Show temperature chart for a city    | R1          | Selected "Växjö" in the city list and clicked "Show".     | A bar chart of the last seven days' temperatures for Växjö.         | ✅ As expected.                                                              |
| Unknown city name                    | R3          | Typed "Atlantis" in the search field and pressed Enter.   | A clear message that the city wasn't found; no chart is drawn.      | ❌ An empty chart was drawn – fixed, the message is now shown instead.       |

**Your test results:**

| Test case | Requirement | Input | Expected outcome | Actual outcome |
| --------- | ----------- | ----- | ---------------- | -------------- |
| TC-FR1.1 | FR-1 | Entered "Book dentist appointment" into the text input and clicked "Done". | "Book dentist appointment" is added to the list of tasks. | ✅ As expected. |
| TC-FR2.1 | FR-2 | Entered "Dentist appointment" into the text input, set the date input to 23/12/2026, and clicked "Done". | The task is added to the list of tasks on 23 December 2026. | ✅ As expected. |
| TC-FR3.1 | FR-3 | Clicked "..." next to "Book dentist appointment" and clicked "Delete" in the opened window. | The task disappears from the list of tasks. | ✅ As expected. |

## Known Issues in Third-Party Modules

*List any flaws you found in the other student's module that affected your application, how they
show up, and how you handled them (e.g. a workaround, or a link to an issue you filed in the
module's repository). Write "None found" if there weren't any.*

Answer:
None found

[#8]: https://github.com/pj1401/todo-calendar/issues/8
[#9]: https://github.com/pj1401/todo-calendar/issues/9
[#22]: https://github.com/pj1401/todo-calendar/issues/22
[#23]: https://github.com/pj1401/todo-calendar/issues/23
[#60]: https://github.com/pj1401/todo-calendar/issues/60
[#87]: https://github.com/pj1401/todo-calendar/issues/87
