	var updateData = {"visitorLoginState":"No","visitorId":"b1o5f8df7vflpdmod8gli7hspv","visitorSessionID":"b1o5f8df7vflpdmod8gli7hspv","visitorType":"new customer","visitorLifetimeValue":0};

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
