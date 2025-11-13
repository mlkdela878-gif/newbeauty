	var updateData = {"visitorLoginState":"No","visitorId":"rhgosampphq0uaigk4m19856bn","visitorSessionID":"rhgosampphq0uaigk4m19856bn","visitorType":"new customer","visitorLifetimeValue":0};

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
