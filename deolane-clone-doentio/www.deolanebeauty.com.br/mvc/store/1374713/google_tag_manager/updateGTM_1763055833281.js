	var updateData = {"visitorLoginState":"No","visitorId":"32958krnqtsdpdjf398dpfoshu","visitorSessionID":"32958krnqtsdpdjf398dpfoshu","visitorType":"new customer","visitorLifetimeValue":0};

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
