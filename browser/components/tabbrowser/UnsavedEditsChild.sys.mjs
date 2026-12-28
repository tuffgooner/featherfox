/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * Reports the first edit the user makes in a document, separately for fields
 * session store restores and for those it doesn't, such as a custom editor or a
 * password field.
 */
export class UnsavedEditsChild extends JSWindowActorChild {
  #reported = new Set();

  handleEvent(event) {
    if (!event.isTrusted) {
      return;
    }
    let target = event.composedTarget;
    let isRestorable =
      (HTMLInputElement.isInstance(target) ||
        HTMLTextAreaElement.isInstance(target) ||
        HTMLSelectElement.isInstance(target)) &&
      !(HTMLInputElement.isInstance(target) && target.hasBeenTypePassword) &&
      target.autocomplete != "off" &&
      !target.containingShadowRoot;
    if (!this.#reported.has(isRestorable)) {
      this.#reported.add(isRestorable);
      this.sendAsyncMessage("UnsavedEdits:Edited", { isRestorable });
    }
  }
}
