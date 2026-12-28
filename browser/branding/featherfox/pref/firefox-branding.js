/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// This file contains branding-specific prefs.

pref("startup.homepage_override_url", "");
pref("startup.homepage_welcome_url", "");
pref("startup.homepage_welcome_url.additional", "");
// The time interval between checks for a new version (in seconds)
pref("app.update.interval", 86400); // 24 hours
// Give the user x seconds to react before showing the big UI. default=24 hours
pref("app.update.promptWaitTime", 86400);
// URL user can browse to manually if for some reason all update installation
// attempts fail.
pref("app.update.url.manual", "");
// A default value for the "More information about this update" link
// supplied in the "An update is available" page of the update wizard.
pref("app.update.url.details", "");

// The number of days a binary is permitted to be old
// without checking for an update.  This assumes that
// app.update.checkInstallTime is true.
pref("app.update.checkInstallTime.days", 2);

// Give the user x seconds to reboot before showing a badge on the hamburger
// button. default=immediately
pref("app.update.badgeWaitTime", 0);

// Number of usages of the web console.
// If this is less than 5, then pasting code into the web console is disabled
pref("devtools.selfxss.count", 5);

// Low-memory defaults.
pref("dom.ipc.processPrelaunch.enabled", false);
pref("media.rdd-process.eager-launch", false);
pref("browser.newtab.preload", false);
pref("dom.ipc.keepProcessesAlive.privilegedabout", 0);
pref("dom.memory.memory_pressure_on_background", 2);
pref("dom.ipc.processPriorityManager.backgroundGracePeriodMS", 10000);
pref("browser.sessionhistory.max_total_viewers", 0);
pref("browser.cache.memory.capacity", 8192);
pref("image.mem.surfacecache.max_size_kb", 524288);
pref("image.mem.surfacecache.min_expiration_ms", 20000);
pref("media.mediasource.eviction_threshold.video", 83886080);
pref("media.mediasource.eviction_threshold.audio", 10485760);
pref("gfx.canvas.accelerated.cache-size", 64);
pref("gfx.canvas.accelerated.reserve-empty-cache", 8);
pref("javascript.options.mem.nursery.max_kb", 16384);
pref("javascript.options.mem.worker.nursery.max_kb", 4096);
pref("javascript.options.mem.gc_allocation_threshold_mb", 12);
pref("javascript.options.mem.gc_malloc_threshold_base_mb", 20);
pref("javascript.options.mem.gc_low_frequency_heap_growth", 130);
pref("javascript.options.mem.gc_high_frequency_small_heap_growth", 200);
pref("javascript.options.mem.gc_high_frequency_large_heap_growth", 130);
pref("javascript.options.compact_on_user_inactive_delay", 5000);
pref("memory.phc.size_kb", 1152);

// More aggressive cuts that trade convenience or features for memory.
pref("browser.tabs.unloadIdle.enabled", true);
pref("browser.tabs.unloadIdle.afterMinutes", 10);
pref("dom.ipc.processCount.webIsolated", 1);
pref("gfx.webrender.triple-buffering.enabled", false);
pref("browser.ml.enable", false);
pref("browser.ml.chat.enabled", false);
pref("browser.ml.linkPreview.enabled", false);
pref("places.semanticHistory.featureGate", false);
pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
pref("browser.newtabpage.activity-stream.feeds.system.topstories", false);
