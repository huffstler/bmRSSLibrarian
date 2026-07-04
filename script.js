
async function getBaseURL() {
	const userGet = await browser.storage.local.get("userHash");
	const instanceGet = await browser.storage.local.get("rssLibInstance");
	return `${instanceGet.rssLibInstance}?id=${userGet.userHash}&url=`;
}

browser.bookmarks.onCreated.addListener(async (id, bookmark) => {
	// Ensure it's an actual webpage bookmark and not a folder
	if (bookmark.url) {
		var baseURL = await getBaseURL();
		// Construct parameters (e.g., passing the bookmarked URL and Title)
		const requestUrl = `${baseURL}${bookmark.url}`;
		console.log(`Sending GET to ${requestUrl}`)

		fetch(requestUrl)
			.then(response => console.log('GET request sent successfully:', response.status))
			.catch(error => console.error('Error sending GET request:', error));
	}
});
