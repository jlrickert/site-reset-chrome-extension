chrome.commands.onCommand.addListener(async (command) => {
    if (command !== "clear-site-data") return;

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
    });
    if (!tab?.url) return;

    try {
        const url = new URL(tab.url);
        const origin = url.origin;

        await chrome.browsingData.remove(
            { origins: [origin] },
            {
                "cache": true,
                "cookies": true,
                "localStorage": true,
                "indexedDB": true,
                "webSQL": true,
            },
        );

        chrome.notifications.create({
            type: "basic",
            iconUrl: chrome.runtime.getURL("icon.png"),
            title: "Site Data Cleared",
            message: `Data cleared for ${origin}`,
        });
    } catch (e) {
        console.error(e);
    }
});
