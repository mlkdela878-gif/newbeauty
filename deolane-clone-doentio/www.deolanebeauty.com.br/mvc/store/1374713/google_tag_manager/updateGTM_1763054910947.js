	var updateData = {"visitorLoginState":"No","visitorId":"te3v19jfjor8h7juvinn6qj9vt","visitorSessionID":"te3v19jfjor8h7juvinn6qj9vt","visitorType":"new customer","visitorLifetimeValue":0};

window.onload = function() {
	var eventObj = {
	"event": "tray.updateGTM"
	};
	updateData = jQuery.extend(updateData, {
		"siteSearchFrom": document.referrer
	});
	dataLayer.push(jQuery.extend(eventObj, updateData));

	console.info('[DataLayer] UpdateGTM executed.')
};
