	var updateData = {"visitorLoginState":"No","visitorId":"4rkfr8hd91vke34d2oe8afk727","visitorSessionID":"4rkfr8hd91vke34d2oe8afk727","visitorType":"new customer","visitorLifetimeValue":0};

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
