	var updateData = {"visitorLoginState":"No","visitorId":"lf34rs9psg9mii1mef0rjus3iq","visitorSessionID":"lf34rs9psg9mii1mef0rjus3iq","visitorType":"new customer","visitorLifetimeValue":0};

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
