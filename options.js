function saveOptions(e) {
	e.preventDefault();
	browser.storage.local.set({
		userHash: document.querySelector("#rsslibuh").value,
		rssLibInstance: document.querySelector("#rsslibinstance").value
	});
}

function restoreOptions() {
	function setUser(result) {
		document.querySelector("#rsslibuh").value = result.userHash || `Enter your "User Hash" here.`;
	}
	function setInstance(result) {
		document.querySelector("#rsslibinstance").value = result.rssLibInstance || `Enter the RSS Librarian Instance URL here.`;
	}
	function onError(error) {
		console.log(`Error: ${error}`);
	}

	let user = browser.storage.local.get("userHash");
	user.then(setUser, onError);
	let instance = browser.storage.local.get("rssLibInstance");
	instance.then(setInstance, onError);
}

document.addEventListener("DOMContentLoaded", restoreOptions);
document.querySelector("form").addEventListener("submit", saveOptions);
