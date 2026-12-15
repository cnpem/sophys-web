# @sophys-web/widgets

## 0.9.1

### Patch Changes

- Updated dependencies [9f6d37b]
  - @sophys-web/api-client@0.5.0
  - @sophys-web/api@0.5.0

## 0.9.0

### Minor Changes

- e834ce5: Add ClearQueue widget to CompactQueue widget.

## 0.8.0

### Minor Changes

- c7f87ec: Refactor the AnyField widget for better multi-select functionality using shadcn's Combobox components. It also replace Select based components with Combobox for better experiece filtering large enum-like lists.

### Patch Changes

- 90ba8ce: Fix: Include "list" type in the conditional for rendering the MultiSelectField in the AnyField widget component.

## 0.7.0

### Minor Changes

- 91b0137: Add FieldLabelWithTooltip component for generating a FieldLabel with a tooltip for additional information.

## 0.6.0

### Minor Changes

- 583d6b4: Add LoopModeSwitch component for changing the queue mode.
- fdade43: Move queue loop state and state setter to the api-client's useQueue hook so the state can be used by multiple components.

### Patch Changes

- Updated dependencies [d3d6296]
- Updated dependencies [fdade43]
  - @sophys-web/api@0.4.0
  - @sophys-web/api-client@0.4.0

## 0.5.2

### Patch Changes

- Updated dependencies [6510198]
- Updated dependencies [4b04831]
  - @sophys-web/api@0.3.0
  - @sophys-web/ui@0.5.0
  - @sophys-web/api-client@0.3.1

## 0.5.1

### Patch Changes

- 27db97d: Refactor api routes to organize httpserver related routes under the httpserver namespace.
- Updated dependencies [f00f1f7]
- Updated dependencies [0697820]
- Updated dependencies [323687c]
- Updated dependencies [1c14816]
- Updated dependencies [27db97d]
- Updated dependencies [6526721]
- Updated dependencies [5c4d645]
  - @sophys-web/api@0.2.0
  - @sophys-web/ui@0.4.0
  - @sophys-web/api-client@0.3.0

## 0.5.0

### Minor Changes

- c6fb430: Fixed parsing literals for AnyForm component and createSchema helper function. Accounting for the cases:

  - "typing.Optional[typing.Literal['option1', 'option2']]"
  - "typing.Literal['option1', 'option2']"
  - "Optional[Literal['option1', 'option2']]"
  - "typing.Optional[list[typing.Literal['option1', 'option2']]]"

- 829966b: Export defaultColumnsMap as a helper for building custom columns based on the default.

### Patch Changes

- Updated dependencies [e9bfaf0]
  - @sophys-web/api@0.1.3
  - @sophys-web/api-client@0.2.2

## 0.4.1

### Patch Changes

- 9a48ca7: Docs: add import statements to the control bar examples.
- 9ec4be0: Add basic usage docs in README.

## 0.4.0

### Minor Changes

- edf1991: Added CancelRunningItemButton and EmergencyStopButton components for single click pause-and-stop actions.
- 088ff3f: Export columnHelper creator and add docs on how to customize and extend queue and history table columns.
- 320226d: Add a combined pause and pause immediate actions in the same pause button that triggers the "immediate" action if there is a pause action already scheduled (i.e. second click).
- 3e04678: Created independent composable components based on the former Controls widget providing independent and customizable control bar, environment, queue and run engine controls.

- Deprecated the former Controls widget block. Its original composition is available in the new ControlBar component docs.

- 09b5927: Set proposal field with login data in generic form (used for editing or generatign forms for any plan).
- 2499079: Updated schema generation for generic forms for checking if the field is optional by looking for a default value in the plan parameter annotation.

### Patch Changes

- 35c1222: Fixed schema generation to generate optional fields based also on the existence of a default value.

## 0.3.0

### Minor Changes

- b1f6dbc: Creating a compact queue widget for interacting with queue and history with more features and state feedback for manipulate and visualize items.

### Patch Changes

- Updated dependencies [b1f6dbc]
- Updated dependencies [b1f6dbc]
  - @sophys-web/ui@0.2.0
  - @sophys-web/api@0.1.2
  - @sophys-web/api-client@0.2.1

## 0.2.0

### Minor Changes

- b28483e: Add text input confirmation to enable the environment destroy action.
- 037d715: Created a controls widget component to manage environment, queue and run engine.
  Added the ability to destroy environments via the use-status hook in the api-client package.
  Added the ability to destroy environments in the controls widget in the widgets package.
  Updated the qua-ui and spu-ui packages to use the new controls widget.

  Added the button-group component set to the ui package.
  Added the spinner component to the ui package.
  Updated the ui package's alert-dialog component set based on the latest changes from shadcn/ui.

### Patch Changes

- 2fcfc27: Refactor (RE) stop messages to be more descriptive, referring to the resulting states and actions available to the user instead of just the name of the httpserver endpoint.
- bcea9c8: Improve pause icons by using a pair of icons in each button (pause + clock with exclamation mark for "pause now" and pause + milestone for "pause in the next checkpoint").
  Change pause pending state to never block the "pause now" button, allowing users to pause immediately even if a pause is already scheduled. Also add a pulsating animation to the buttons and tooltip message to indicate that a pause is already scheduled.
- Updated dependencies [fddcd55]
- Updated dependencies [18687a4]
- Updated dependencies [037d715]
  - @sophys-web/api@0.1.1
  - @sophys-web/ui@0.1.1
  - @sophys-web/api-client@0.2.0

## 0.1.1

### Bug Fixes

- Added support for Literal fields in multi-select form item component.
