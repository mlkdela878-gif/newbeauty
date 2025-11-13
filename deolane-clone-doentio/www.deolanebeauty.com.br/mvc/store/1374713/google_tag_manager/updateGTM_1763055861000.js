	var updateData = {"visitorLoginState":"No","visitorId":"lbsimvkcj4usno1mi6d3iop30s","visitorSessionID":"lbsimvkcj4usno1mi6d3iop30s","visitorType":"new customer","visitorLifetimeValue":0};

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
