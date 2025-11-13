	var updateData = {"visitorLoginState":"No","visitorId":"j0rj02jjruhluk344kvpuk9ks9","visitorSessionID":"j0rj02jjruhluk344kvpuk9ks9","visitorType":"new customer","visitorLifetimeValue":0};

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
