# 40 — Manual Test Cases

## Purpose

Provide an executable manual test catalogue for release verification, covering the
workflows that automated tests do not yet exercise. Each case lists preconditions,
steps and expected results.

## Overview

Test environments:

| ID | Environment |
|---|---|
| E1 | VS Code desktop with a workspace, GCC installed |
| E2 | VS Code desktop without GCC |
| E3 | VS Code desktop with GDB installed |
| E4 | clean profile / fresh install |
| E5 | light theme and dark theme |
| E6 | restricted network (no external AI) |

Record results with the template at the end.

## Detailed sections

### 1. Installation and activation

| ID | Title | Preconditions | Steps | Expected |
|---|---|---|---|---|
| INS-01 | Install VSIX | E4 | Install `.vsix` via CLI/UI | Extension listed, no errors |
| INS-02 | Activate via command | E4 | Run "DAA Companion: Open Dashboard" | Panel opens, no error notification |
| INS-03 | Activate via Activity Bar | E4 | Click DAA Companion icon | Explorer view shows AI Assistant, Practice Centre, categories |
| INS-04 | Reactivate existing panel | INS-02 | Run command again | Same panel revealed, not duplicated |
| INS-05 | Uninstall/reinstall | INS-01 | Uninstall, reinstall, open progress | Global learning data preserved |

### 2. Navigation

| ID | Title | Steps | Expected |
|---|---|---|---|
| NAV-01 | Header modules | Click Dashboard, Library, Playground, Practice, AI Assistant, Progress | Correct page each time |
| NAV-02 | Active state | Observe header after each click | Active item highlighted, `aria-current=page` |
| NAV-03 | Library deep link | Run "Algorithm Library" command | Library opens (not dashboard) |
| NAV-04 | Practice deep link | Run "Practice Centre" | Practice opens |
| NAV-05 | AI deep link | Run "AI Learning Assistant" | Assistant opens |
| NAV-06 | Onboarding deep link | Run "Onboarding" | Onboarding opens |
| NAV-07 | Back links | From detail to library; quiz to practice | Return to correct parent |
| NAV-08 | Category card | Click a dashboard category | Library filtered to that category |
| NAV-09 | Empty category | Open a category with no algorithms | Empty list, no crash, no fabricated items |

### 3. Library and detail

| ID | Title | Steps | Expected |
|---|---|---|---|
| LIB-01 | List algorithms | Open Library | 7 algorithms shown |
| LIB-02 | Search | Type "quick" | Quick Sort only (plus matches) |
| LIB-03 | Filter | Filter Sorting | 5 sorting algorithms |
| LIB-04 | Detail completeness | Open Binary Search | Theory, problem, approach, pseudocode, complexity, use cases, related |
| LIB-05 | Detail actions | Observe buttons | Visualize, Analyze, Performance, Compare, Playground available |

### 4. Visualiser

| ID | Title | Steps | Expected |
|---|---|---|---|
| VIS-01 | Default input | Open visualiser for Bubble Sort | Trace generated, first step shown |
| VIS-02 | Play/pause | Press Play then Pause | Steps advance, pause holds position |
| VIS-03 | Step controls | Next/Previous/Restart/First/Last | Index changes within bounds |
| VIS-04 | Speed | Change 0.25x→4x | Interval changes proportionally |
| VIS-05 | Invalid input | Enter empty/non-numeric/too large | Validation message; no trace |
| VIS-06 | Pseudocode highlight | Step through | Current line matches step |
| VIS-07 | Variables/counters | Step through | Values and counters update |
| VIS-08 | Search found/absent | Binary search present vs absent key | `found` vs `eliminated` states correct |
| VIS-09 | Large trace | Use a large valid input | UI responsive; timeline windowed |

### 5. Playground (requires E1)

| ID | Title | Steps | Expected |
|---|---|---|---|
| PG-01 | Compiler status | Open Playground | GCC detected with version, or actionable hint |
| PG-02 | Compile valid | Basic template → Compile | Success, no diagnostics |
| PG-03 | Compile error | Remove semicolon → Compile | Error diagnostic with line, explanation, suggestion |
| PG-04 | Run with stdin | Run basic template with input | stdout shown, exit code 0 |
| PG-05 | Runtime error | Divide by zero/abort | `runtime-error`, exit code shown |
| PG-06 | Timeout | Infinite loop | Stopped at timeout, status `timeout` |
| PG-07 | Output cap | Print continuously | Output truncated, app responsive |
| PG-08 | Stop | Run long program → Stop | `cancelled`, process gone |
| PG-09 | Templates | Load each of 8 templates | Compiles or has documented input |
| PG-10 | Save/load program | Save, clear, load | Source restored; `.c` file exists |
| PG-11 | Test cases | Add tests, run | Per-case results with chosen comparison mode |
| PG-12 | History | Run several programs | History entries; clear works |
| PG-13 | No GCC | Use E2 | Clear install guidance; no crash |

### 6. Debugger (requires E3)

| ID | Title | Steps | Expected |
|---|---|---|---|
| DBG-01 | Start debugging | Set breakpoint, start | Stops at breakpoint |
| DBG-02 | Step over/into/out | Use controls | Line advances as expected |
| DBG-03 | Continue | Continue to next breakpoint | Stops correctly |
| DBG-04 | Variables | Inspect locals/arrays | Values and expansion correct |
| DBG-05 | Call stack | Observe frames | Frame list matches |
| DBG-06 | Stop | Stop debugging | Session ends cleanly |
| DBG-07 | No GDB | E2 | Clear error, no hang |

### 7. Complexity and performance

| ID | Title | Steps | Expected |
|---|---|---|---|
| CPX-01 | Theoretical | Open analyzer | Classes + derivations + assumptions |
| CPX-02 | Counters | Observe metrics | Instrumented values; unsupported shown n/a |
| CPX-03 | Space | Observe space panel | Theoretical/estimated/measured separated |
| CPX-04 | Benchmark | Run performance lab | Warm-up + trials, timings, validation |
| CPX-05 | Cancel benchmark | Start → Cancel | Stops promptly |
| CPX-06 | Growth chart | Run input sizes | Points plotted; log toggle works |
| CPX-07 | Comparison | Compare two sorts | Table shown; cross-family warning |
| CPX-08 | Export MD/CSV/JSON | Export each | Save dialog, file opens, labels included |
| CPX-09 | Classification | Inspect any number | Label matches class |

### 8. Practice

| ID | Title | Steps | Expected |
|---|---|---|---|
| PRA-01 | Overview | Open Practice | Counts for bank/challenges/practicals/viva |
| PRA-02 | Start quiz | Preset 5 questions | Questions load, timer visible |
| PRA-03 | Learning mode | Answer wrong | Immediate feedback + explanation |
| PRA-04 | Test mode | Answer, submit | No feedback until submit |
| PRA-05 | Mark/navigate | Mark and jump | State preserved |
| PRA-06 | Resume | Abandon, reopen | Unfinished attempt restored |
| PRA-07 | Submit | Finish | Score, accuracy, topic breakdown |
| PRA-08 | Negative marking | Configure >0 | Score deducts as described |
| PRA-09 | Revision | Retry wrong answers | Revision set contains them |

### 9. Challenges

| ID | Title | Steps | Expected |
|---|---|---|---|
| CHA-01 | List | Open challenges | 23 listed |
| CHA-02 | Public tests | Visible cases shown | Inputs visible |
| CHA-03 | Hidden inputs | Inspect UI | Never shown |
| CHA-04 | Accepted | Correct solution | All tests pass → accepted |
| CHA-05 | Wrong answer | Incomplete solution | Rejected with per-case feedback |
| CHA-06 | Compile error | Broken code | `compile-error` + diagnostics |
| CHA-07 | Timeout | Slow solution | `time-limit-exceeded` |
| CHA-08 | Reference solution | After submit | Available as implemented |

### 10. Practicals, viva, mock exams

| ID | Title | Steps | Expected |
|---|---|---|---|
| PRC-01 | Practical list | Open practicals | 10 papers |
| PRC-02 | Modes | Guided/independent/mock | Content adapts |
| PRC-03 | Viva | Open viva | 27 questions with answers |
| PRC-04 | Self assessment | Answer and compare | Feedback consistent with keywords |
| PRC-05 | Mock exam | Start a mock | Timer visible, clearly practice-only |
| PRC-06 | Progress integration | Complete one | Progress reflects it |

### 11. Progress and persistence

| ID | Title | Steps | Expected |
|---|---|---|---|
| PRG-01 | Statistics | Complete quiz/challenge | Counts update |
| PRG-02 | Topic performance | Answer questions | Per-topic accuracy |
| PRG-03 | Achievements | Earn first quiz/algorithm | Awarded once |
| PRG-04 | Recommendations | Have wrong answers | Reasons shown |
| PRG-05 | Export | Export JSON | File valid, contains version |
| PRG-06 | Import | Import exported file | Data restored, stats recomputed |
| PRG-07 | Reset | Reset progress | Empty defaults, no crash |
| PRG-08 | Corrupt state | Inject invalid state (dev) | Defaults, extension usable |
| PRG-09 | Restart | Reload VS Code | Data persists |

### 12. AI assistant

| ID | Title | Steps | Expected |
|---|---|---|---|
| AI-01 | Offline status | Open assistant | Local provider, no key required |
| AI-02 | Ask offline | Ask "Explain bubble sort" | Answer with sources, no network |
| AI-03 | Modes | Switch all 7 modes | Answers adapt |
| AI-04 | Context | Attach algorithm/code/step | Shown before sending |
| AI-05 | Consent withheld | External provider, consent off | Documentation only + notice |
| AI-06 | Consent on | Enable consent, attach code | Context sent (verify in settings/behavior) |
| AI-07 | Key storage | Set key, reopen | Status shows key present; value never shown |
| AI-08 | Clear key | Clear | Status shows absent |
| AI-09 | Test connection | Test provider | Success/failure message |
| AI-10 | Stream/stop | Ask, stop mid-answer | Partial text, stop works |
| AI-11 | Regenerate | Regenerate answer | Replaces last answer |
| AI-12 | Conversations | New/delete/clear | Lists update |
| AI-13 | Question generation | Generate 5 | Drafts pending, validated |
| AI-14 | Review | Approve/reject | Approved usable; rejected noted |
| AI-15 | Editor action | Select code → Explain | Assistant opens with code attached |
| AI-16 | Empty selection | Run editor action | Info message, no request |
| AI-17 | Budget | Attach large context | Truncation reported |
| AI-18 | Invalid key | Wrong key | Actionable error, app usable |

### 13. Theme and accessibility

| ID | Title | Steps | Expected |
|---|---|---|---|
| THM-01 | Dark theme | Switch to dark | Surfaces/text readable |
| THM-02 | Light theme | Switch to light | Surfaces/text readable, no dark blocks |
| THM-03 | Keyboard nav | Tab through header/pages | All controls reachable |
| THM-04 | Landmarks | Inspect header | `navigation` role + label |
| THM-05 | Current page | Navigate | `aria-current` updates |
| THM-06 | Zoom | 200% zoom | Usable, no critical clipping |
| THM-07 | Reduced motion | Enable OS preference | (Expected) auto-play still runs — known gap |

### 14. Security and limits

| ID | Title | Steps | Expected |
|---|---|---|---|
| SEC-01 | Dangerous flag | Add `-wrapper`/`-B` extra arg | Rejected with message |
| SEC-02 | Shell metachar | Add `; rm -rf` arg | Rejected |
| SEC-03 | Key in UI | Inspect network/UI | Key never returned |
| SEC-04 | CSP | Inspect webview console | No CSP violations |
| SEC-05 | Untrusted workspace | Open untrusted repo, run code | (Expected) executes — known gap |
| SEC-06 | Process tree | Program spawns child, timeout | Child terminated (POSIX verified via code) |

### 15. Result recording template

| Field | Value |
|---|---|
| Test ID | |
| Build/version | |
| OS / VS Code | |
| Environment (E1–E6) | |
| Result | Pass / Fail / Blocked |
| Evidence | Screenshot/log |
| Notes | |

### 16. Release smoke subset

Minimum before release:

`INS-01, INS-02, NAV-01..06, LIB-01, LIB-04, VIS-01..05, PG-01..05, CPX-01..04,
PRA-02, PRA-07, CHA-04, AI-01, AI-02, AI-05, THM-01, THM-02, PRG-09`

## Code References

- Routes and features referenced above map to `src/webview/pages/*`.
- Protocol behaviours map to `src/extension/*/message-handler.ts`.

## Related Files

- `documents/39-Testing-Strategy.md`
- `documents/43-Known-Issues.md`
- `documents/27-Deployment-Guide.md`

## Dependencies

E1–E6 environments, GCC, GDB, optional AI keys.

## Recommendations

Automate the smoke subset first (activation, navigation, deep links), then extend to
toolchain flows. Track results in the release checklist.

## Future Improvements

- Convert this catalogue into an E2E suite.
- Add environment provisioning scripts.
- Add screenshots per case.

## See also

- [39-Testing-Strategy.md](./39-Testing-Strategy.md)
- [27-Deployment-Guide.md](./27-Deployment-Guide.md)
- [43-Known-Issues.md](./43-Known-Issues.md)
