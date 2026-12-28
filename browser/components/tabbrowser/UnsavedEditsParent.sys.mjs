/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export class UnsavedEditsParent extends JSWindowActorParent {
  hasRestorableEdits = false;
  hasUnrestorableEdits = false;

  receiveMessage({ name, data }) {
    if (name == "UnsavedEdits:Edited") {
      if (data.isRestorable) {
        this.hasRestorableEdits = true;
      } else {
        this.hasUnrestorableEdits = true;
      }
    }
  }
}
