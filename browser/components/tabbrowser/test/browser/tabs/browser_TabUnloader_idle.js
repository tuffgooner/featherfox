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

add_setup(async function () {
  await SpecialPowers.pushPrefEnv({
    set: [["browser.tabs.unloadIdle.enabled", true]],
  });
});

add_task(async function test_idle_tabs_are_unloaded_selectively() {
  let initialTab = gBrowser.selectedTab;
  let plain = await addBackgroundTab("<p>plain");
  let untouchedForm = await addBackgroundTab("<input id=a>");
  let scriptedForm = await addBackgroundTab(
    "<input id=a><script>a.value = 'set by the page'</script>"
  );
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

  is(await TabUnloader.unloadIdleTabs(0), 3, "Three tabs are unloaded");
  ok(!plain.linkedPanel, "A plain tab is unloaded");
  ok(!untouchedForm.linkedPanel, "A tab with an untouched form is unloaded");
  ok(!scriptedForm.linkedPanel, "A tab whose page fills a form is unloaded");
  ok(typedForm.linkedPanel, "A tab with typed text is kept");
  ok(framedForm.linkedPanel, "A tab with typed text in a frame is kept");
  ok(pinned.linkedPanel, "A pinned tab is kept");
  ok(initialTab.linkedPanel, "The selected tab is kept");

  for (let tab of [
    plain,
    untouchedForm,
    scriptedForm,
    typedForm,
    framedForm,
    pinned,
  ]) {
    BrowserTestUtils.removeTab(tab);
  }
});

add_task(async function test_edits_session_store_misses_are_kept() {
  for (let html of [
    "<div contenteditable>",
    "<input type=password>",
    "<input autocomplete=off>",
    "<iframe srcdoc='<div contenteditable>'>",
  ]) {
    let tab = await BrowserTestUtils.openNewForegroundTab(
      gBrowser,
      PAGE + encodeURIComponent(html)
    );
    let { browsingContext } = tab.linkedBrowser;
    let target = browsingContext.children[0] ?? browsingContext;
    await SpecialPowers.spawn(target, [], () => {
      content.document.querySelector("[contenteditable], input").focus();
    });
    await BrowserTestUtils.synthesizeKey("a", {}, target);
    await TestUtils.waitForCondition(
      () =>
        target.currentWindowGlobal.getExistingActor("UnsavedEdits")
          ?.hasUnrestorableEdits,
      `The edit is reported for ${html}`
    );
    await BrowserTestUtils.switchTab(gBrowser, gBrowser.tabs[0]);

    is(await TabUnloader.unloadIdleTabs(0), 0, "No tab is unloaded");
    ok(tab.linkedPanel, `A tab with an edit is kept for ${html}`);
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

add_task(async function test_memory_is_minimized_after_unloading() {
  await SpecialPowers.pushPrefEnv({
    set: [["browser.tabs.unloadIdle.minimizeMemory", true]],
  });
  let tab = await addBackgroundTab("<p>plain");
  let minimized = TestUtils.topicObserved(
    "memory-pressure",
    (_, data) => data == "heap-minimize"
  );
  await TabUnloader.checkIdle(0);
  await minimized;
  ok(!tab.linkedPanel, "The tab is unloaded and memory is minimized");
  BrowserTestUtils.removeTab(tab);
  await SpecialPowers.popPrefEnv();
});

add_task(async function test_timer_follows_pref() {
  TabUnloader.updateIdleTimer();
  ok(TabUnloader._idleTimer, "The timer runs while the feature is enabled");
  await SpecialPowers.pushPrefEnv({
    set: [["browser.tabs.unloadIdle.enabled", false]],
  });
  ok(!TabUnloader._idleTimer, "The timer stops when the feature is disabled");
});
