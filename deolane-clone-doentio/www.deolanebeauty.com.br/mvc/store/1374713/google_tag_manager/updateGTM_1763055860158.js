	var updateData = {"visitorLoginState":"No","visitorId":"t733p3pa3tvmro3b874ljupsgu","visitorSessionID":"t733p3pa3tvmro3b874ljupsgu","visitorType":"new customer","visitorLifetimeValue":0};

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
