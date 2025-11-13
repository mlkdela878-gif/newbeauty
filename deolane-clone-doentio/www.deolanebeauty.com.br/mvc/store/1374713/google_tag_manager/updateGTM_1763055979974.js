	var updateData = {"visitorLoginState":"No","visitorId":"kpqqff16meqq5a081einf13j0s","visitorSessionID":"kpqqff16meqq5a081einf13j0s","visitorType":"new customer","visitorLifetimeValue":0};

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
