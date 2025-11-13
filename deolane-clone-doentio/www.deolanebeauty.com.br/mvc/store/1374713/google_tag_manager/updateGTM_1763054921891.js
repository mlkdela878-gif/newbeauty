	var updateData = {"visitorLoginState":"No","visitorId":"hntfegnnjopmda6fd3b0u12jcs","visitorSessionID":"hntfegnnjopmda6fd3b0u12jcs","visitorType":"new customer","visitorLifetimeValue":0};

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
