	var updateData = {"visitorLoginState":"No","visitorId":"3ri09lv5nfvuehh0d356c44gsi","visitorSessionID":"3ri09lv5nfvuehh0d356c44gsi","visitorType":"new customer","visitorLifetimeValue":0};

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
