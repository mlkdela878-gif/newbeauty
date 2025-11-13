	var updateData = {"visitorLoginState":"No","visitorId":"r7eqluknog1mcc11rdvf7o287q","visitorSessionID":"r7eqluknog1mcc11rdvf7o287q","visitorType":"new customer","visitorLifetimeValue":0};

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
