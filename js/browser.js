/*
    Says on <html> which browser this is, so that site.css can lead with the install button
    that works here.

    Loaded in the <head> and not as a module, so it is done before anything is drawn and
    nothing moves afterwards. Every browser built on Chromium installs from the Chrome store,
    Edge aside, and every browser on an iPhone is Safari underneath, so none of them is
    matched.
*/

"use strict";

(() => {
    const agent = navigator.userAgent;
    const phone = /Android/.test(agent);
    document.documentElement.dataset.browser =
        (/Firefox\//.test(agent)) ? ((phone) ? "firefox-android" : "firefox") :
        (phone) ? "android" :
        (/Edg\//.test(agent)) ? "edge" :
        (/Chrome\//.test(agent)) ? "chrome" : "other";
})();
