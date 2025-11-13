	var updateData = {"visitorLoginState":"No","visitorId":"6lasgv5sllh49bf5he9g7t7dvh","visitorSessionID":"6lasgv5sllh49bf5he9g7t7dvh","visitorType":"new customer","visitorLifetimeValue":0};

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
