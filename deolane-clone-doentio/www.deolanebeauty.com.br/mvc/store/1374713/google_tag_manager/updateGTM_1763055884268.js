	var updateData = {"visitorLoginState":"No","visitorId":"pqf7h93vmfm4ohabo9pff8rhro","visitorSessionID":"pqf7h93vmfm4ohabo9pff8rhro","visitorType":"new customer","visitorLifetimeValue":0};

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
