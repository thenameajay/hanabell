chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === "fetchHTML") {
        fetch(msg.url)
            .then(res => res.text())
            .then(html => sendResponse({ html }))
            .catch(err => sendResponse({ error: err.message }));
        return true; // keeps sendResponse async
    }
});
