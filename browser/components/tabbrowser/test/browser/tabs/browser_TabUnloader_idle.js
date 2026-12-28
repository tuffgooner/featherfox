/* Any copyright is dedicated to the Public Domain.
   http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

const { TabUnloader } = ChromeUtils.importESModule(
  "moz-src:///browser/components/tabbrowser/TabUnloader.sys.mjs"
);

const PAGE = "https://example.com/document-builder.sjs?html=";

async function addBackgroundTab(html) {
  let tab = BrowserTestUtils.addTab(gBrowser, PAGE + encodeURIComponent(html));
  await BrowserTestUtils.browserLoaded(tab.linkedBrowser);
  return tab;
}

function typeInto(browsingContext, value) {
  return SpecialPowers.spawn(browsingContext, [value], text => {
    content.document.querySelector("input").setUserInput(text);
  });
}

add_task(async function test_idle_tabs_are_unloaded_selectively() {
  let initialTab = gBrowser.selectedTab;
  let plain = await addBackgroundTab("<p>plain");
  let untouchedForm = await addBackgroundTab("<input id=a>");
  let typedForm = await addBackgroundTab("<input id=a>");
  let framedForm = await addBackgroundTab("<iframe srcdoc='<input id=a>'>");
  let pinned = await addBackgroundTab("<p>pinned");
  gBrowser.pinTab(pinned);

  await typeInto(typedForm.linkedBrowser, "keep me");
  await typeInto(
    framedForm.linkedBrowser.browsingContext.children[0],
    "keep me too"
  );

  is(
    await TabUnloader.unloadIdleTabs(60 * 60 * 1000),
    0,
    "Recently used tabs are not unloaded"
  );

  is(await TabUnloader.unloadIdleTabs(0), 2, "Two tabs are unloaded");
  ok(!plain.linkedPanel, "A plain tab is unloaded");
  ok(!untouchedForm.linkedPanel, "A tab with an untouched form is unloaded");
  ok(typedForm.linkedPanel, "A tab with typed text is kept");
  ok(framedForm.linkedPanel, "A tab with typed text in a frame is kept");
  ok(pinned.linkedPanel, "A pinned tab is kept");
  ok(initialTab.linkedPanel, "The selected tab is kept");

  for (let tab of [plain, untouchedForm, typedForm, framedForm, pinned]) {
    BrowserTestUtils.removeTab(tab);
  }
});

add_task(async function test_active_split_view_is_kept() {
  let tab1 = await addBackgroundTab("<p>left");
  let tab2 = await addBackgroundTab("<p>right");
  await BrowserTestUtils.switchTab(gBrowser, tab1);
  let splitView = gBrowser.addTabSplitView([tab1, tab2]);
  await TestUtils.waitForCondition(
    () => gBrowser.activeSplitView == splitView,
    "The split view becomes active"
  );

  await TabUnloader.unloadIdleTabs(0);
  ok(tab2.linkedPanel, "The visible split view partner is kept");

  splitView.close();
});

add_task(async function test_timer_follows_pref() {
  await SpecialPowers.pushPrefEnv({
    set: [["browser.tabs.unloadIdle.enabled", true]],
  });
  TabUnloader.updateIdleTimer();
  ok(TabUnloader._idleTimer, "The timer runs while the feature is enabled");
  await SpecialPowers.popPrefEnv();
  ok(!TabUnloader._idleTimer, "The timer stops when the feature is disabled");
});
