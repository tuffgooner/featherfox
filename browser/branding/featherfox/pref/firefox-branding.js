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
pref("media.mediasource.eviction_threshold.video", 25165824);
pref("media.mediasource.eviction_threshold.audio", 4194304);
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
pref("browser.tabs.unloadIdle.afterMinutes", 1);
pref("browser.tabs.unloadIdle.minimizeMemory", true);
pref("dom.ipc.processCount.webIsolated", 1);
pref("gfx.webrender.triple-buffering.enabled", false);
pref("browser.ml.enable", false);
pref("browser.ml.chat.enabled", false);
pref("browser.ml.linkPreview.enabled", false);
pref("places.semanticHistory.featureGate", false);
pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
pref("browser.newtabpage.activity-stream.feeds.system.topstories", false);
pref("browser.newtabpage.activity-stream.showSponsored", false);
pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
pref("browser.newtabpage.activity-stream.showWeather", false);
pref("browser.newtabpage.activity-stream.widgets.enabled", false);
pref("browser.topsites.contile.enabled", false);
pref("gfx.webrender.software", true);
pref("gfx.webrender.software.d3d11", false);
pref("layers.acceleration.disabled", true);
pref("media.hardware-video-decoding.enabled", false);
pref("webgl.angle.force-warp", true);
pref("browser.newtabpage.enabled", false);
pref("browser.startup.homepage", "about:blank");
pref("browser.toolbars.bookmarks.visibility", "never");
pref("identity.fxaccounts.enabled", false);
pref("browser.translations.enable", false);
pref("screenshots.browser.component.enabled", false);
pref("browser.tabs.firefox-view", false);
pref("browser.uitour.enabled", false);
pref("nimbus.rollouts.enabled", false);
pref("browser.newtabpage.activity-stream.asrouter.providers.cfr", "null");
pref("browser.newtabpage.activity-stream.asrouter.providers.message-groups", "null");
pref("browser.newtabpage.activity-stream.asrouter.providers.messaging-experiments", "null");
pref("browser.newtabpage.activity-stream.asrouter.providers.onboarding", "null");
pref("toolkit.telemetry.enabled", false);
pref("toolkit.telemetry.unified", false);
pref("toolkit.telemetry.archive.enabled", false);
pref("browser.search.serpEventTelemetryCategorization.enabled", false);
pref("browser.urlbar.quicksuggest.enabled", false);
pref("browser.urlbar.trending.featureGate", false);
pref("browser.uidensity", 1);
pref("ui.prefersReducedMotion", 1);
pref("sidebar.revamp", false);
pref("browser.smartwindow.enabled", false);
pref("browser.ipProtection.enabled", false);
pref("browser.backup.enabled", false);
pref("browser.profiles.enabled", false);
pref("accessibility.force_disabled", 1);
pref("extensions.formautofill.addresses.enabled", false);
pref("extensions.formautofill.creditCards.enabled", false);
pref("reader.parse-on-load.enabled", false);
pref("image.cache.size", 2097152);
pref("media.wmf.media-engine.enabled", 0);
pref("browser.pagethumbnails.capturing_disabled", true);
pref("browser.newtabpage.activity-stream.feeds.topsites", false);
pref("browser.newtabpage.activity-stream.feeds.system.topsites", false);
