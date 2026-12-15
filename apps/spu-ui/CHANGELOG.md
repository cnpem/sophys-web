# @sophys-web/spu-ui

## 0.8.0

### Minor Changes

- a50f8ac: Adding 'takeCapillaryPhoto' ('true'or 'false') to setup1 single acquisition plan.
- cc2c1b7: Setup2: Provides the option to see conflicts between the card type (detected by the robot) and the card type saved in the database in the sample store. The user can now decide whether to keep the sample registers and re check the card type (using the "detect cards" plan) or to delete the sample registers and re register the samples with the correct card type.

### Patch Changes

- Updated dependencies [9f6d37b]
  - @sophys-web/api-client@0.5.0
  - @sophys-web/api@0.5.0
  - @sophys-web/widgets@0.9.1

## 0.7.0

### Minor Changes

- 8175ce5: Adding 'sampleType' ('sample' or 'buffer') to setup2 store and acquisition plans.
- c209d75: Sync the sample card UI based on the type monitored via websocket.
  Samples in the store that are not compatible with the current card type will be removed from the store and the UI will be updated accordingly. This focus on representing the state of the cards in the sample environment and not the database. The state update is triggered by a bluesky plan "Detect cards" that checks the sample environment and updates the card names and types based on a QR code scan in each of the physical cards.
- 945d94c: Refactor "Upload" (csv) form adding standardOption (cleaning) and tecanAspireVolume to the csv schema and example file.
  Removes the components related to the cleaning step of the form, as this input is now in the csv file.

### Patch Changes

- b29bcfa: Removes the "custom" cleaning option from setup1 complete acquisition plan schema, forms and csv parsing.
- 8d420e6: Changing "move inside sample" actions for "align sample", that triggers the same plan, as expected in the server.
- Updated dependencies [e834ce5]
  - @sophys-web/widgets@0.9.0

## 0.6.2

### Patch Changes

- Updated dependencies [c7f87ec]
- Updated dependencies [90ba8ce]
  - @sophys-web/widgets@0.8.0

## 0.6.1

### Patch Changes

- 24aba3b: Fix schema validation for motion speed and aspire volume fields on setup1 plan forms.
- 6c39b6a: Setup1: Remove motion speed field from load sample form.

## 0.6.0

### Minor Changes

- 91b0137: Add aspire volume parameter to load sample form and complete acquisition form for setup1. This parameter is used to determine the volume of liquid to be aspirated in the biocube during the sample loading and positioning process.
- 9954563: Remove bufferTag parameter from setup1 store and plan schemas.

### Patch Changes

- 1748c7a: Update common schemas for better handling sampleTag fields (adding support for being used in unix filenames) and acquireTime fields (removing minimum value restriction of 0.1 seconds supporting positive numbers).
- Updated dependencies [91b0137]
  - @sophys-web/widgets@0.7.0

## 0.5.1

### Patch Changes

- Updated dependencies [d3d6296]
- Updated dependencies [583d6b4]
- Updated dependencies [fdade43]
  - @sophys-web/api@0.4.0
  - @sophys-web/widgets@0.6.0
  - @sophys-web/api-client@0.4.0

## 0.5.0

### Minor Changes

- 0d859eb: Remove capillary acquisition step from the upload csv form.

## 0.4.4

### Patch Changes

- 9fe611f: Update button components for compatibility with new base-ui shadcn button.
- Updated dependencies [6510198]
- Updated dependencies [4b04831]
  - @sophys-web/api@0.3.0
  - @sophys-web/ui@0.5.0
  - @sophys-web/api-client@0.3.1
  - @sophys-web/widgets@0.5.2

## 0.4.3

### Patch Changes

- 8567202: Refactor setup2 store to support two types of samples: "capillary" and "standard" (grid).
- 0c9d481: Setup2: Add support for move_inside_card plan for capillary card.

## 0.4.2

### Patch Changes

- ee87156: Remove "picolo channel" parameter from plans and schemas.

## 0.4.1

### Patch Changes

- 49a682c: Add missing proposal field to setup1 complete acquisition form.

## 0.4.0

### Minor Changes

- Overview:

  - Refactor sample store with new store router client.
  - Created a dedicated section for sample management and setup dependent plans and controls in the UI with the ability to switch between different setups.
  - Refactor source file structure to support multiple setups and their respective plans and controls.
  - Refactor running item controls with more intuitive actions.
  - Setup1:
    - Added sample volume management.
    - Fix complete acquisition form with missing parameters.
    - Added the custom cleaning plan to the on demand plans section in the sample store.
  - Setup2:
    - Introduced sample store and base plans for sample positioning and acquisition.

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
  - @sophys-web/widgets@0.5.1

## 0.3.1

### Patch Changes

- 541b089: Fix build error by updating Dockerfile to avoid using turbo as a global install in the container.
- bc9e450: Added ci for deploying pr versions with a set basePath for deployment to the same hostname with added "/pr<pr-number>" to the path for testing purposes.
- Updated dependencies [c6fb430]
- Updated dependencies [e9bfaf0]
- Updated dependencies [829966b]
  - @sophys-web/widgets@0.5.0
  - @sophys-web/api@0.1.3
  - @sophys-web/api-client@0.2.2

## 0.3.0

### Minor Changes

- 0e4d727: Setup1: Add the "complete aquisition" form as an option for the sample item menu on the tray so the users can set up a complete aquisition for the selected sample item.
- d42a0db: Update load sample form to include fields for the updated plan that performs sample load and positioning.
- 35c1222: Introduce a compact view for running item, queue and history with more responsive queue items and better previews.

### Patch Changes

- 35c1222: Fixed complete aquisition form with missing parameters and added it to the sample menu so a complece acquisition can be submitted for a specific sample.

- Added missing ("use picolo" and "picolo channel") parameters to the acquisition forms.

- Fixed load sample volume parameter validation to allow inputs between 0 and 100 uL and default to 60 uL in the form.

## 0.2.1

### Patch Changes

- b6ba075: Fix default values in CompleteAcquisitionForm so there is no defaults for sample selection.
- Updated dependencies [b1f6dbc]
- Updated dependencies [b1f6dbc]
- Updated dependencies [b1f6dbc]
  - @sophys-web/widgets@0.3.0
  - @sophys-web/ui@0.2.0
  - @sophys-web/api@0.1.2
  - @sophys-web/api-client@0.2.1

## 0.2.0

### Minor Changes

- cc532ee: Refactor load sample form to select volume from a list of possible choices.
- 893acc8: Add option to submit the complete acquisition plan on demand (without custom cleaning options).
- 01e180f: Add standard cleaning form to on demand items.
- 99ebb81: stop adding queue_stop task automatically in "on demand" plans and sumbit them to the end of the queue (default behavior).

### Patch Changes

- d4d6a07: Update Next.js and React version in pnpm workspace and package template.

  Following recommendations from: https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components and https://nextjs.org/blog/CVE-2025-66478

- 48dcee1: Remove requirement for buffer tag in plan forms and derived components.
- 2f592c3: Clear and disable bufferTag field if sampleType is buffer.
- 0587696: Added component for detailed view for history items.
- cc532ee: Display sample info in sample form and fix styling.
- 1e7a584: Refactor capillary state, removing "unknown" state, defaulting to "stale".
- 6244869: Change sample item styles in tray to match style for loaded sample in capilarry state.
- 037d715: Created a controls widget component to manage environment, queue and run engine.
  Added the ability to destroy environments via the use-status hook in the api-client package.
  Added the ability to destroy environments in the controls widget in the widgets package.
  Updated the qua-ui and spu-ui packages to use the new controls widget.

  Added the button-group component set to the ui package.
  Added the spinner component to the ui package.
  Updated the ui package's alert-dialog component set based on the latest changes from shadcn/ui.

- ae7f07a: Fix tray cleanup action and standardize sample type parameter across components.
- Updated dependencies [fddcd55]
- Updated dependencies [2fcfc27]
- Updated dependencies [bcea9c8]
- Updated dependencies [b28483e]
- Updated dependencies [18687a4]
- Updated dependencies [037d715]
  - @sophys-web/api@0.1.1
  - @sophys-web/widgets@0.2.0
  - @sophys-web/ui@0.1.1
  - @sophys-web/api-client@0.2.0

## 0.1.1

### Patch Changes

- 5d19a9d: Changed pvws-store connection handler to get its url from props so a parent server component can load its value from the runtime environment (instead of relying on NEXT* PUBLIC* environment variables that need to be set at build time).

- 6bbac35: fixed (packages/pvws-store): use "clear" action on unsubscribe messages

## 0.1.0

### Minor Changes

- 1c81728: Updated plans schemas to be compatible to recent changes, created widget for rendering a generic form based on the plan annotations, added a download link for an example CSV file in the UploadQueue component.

- Initial changeset

### Patch Changes

- Updated dependencies
  - @sophys-web/auth@0.1.0
  - @sophys-web/api@0.1.0
  - @sophys-web/ui@0.1.0
