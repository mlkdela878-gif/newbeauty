	var updateData = {"visitorLoginState":"No","visitorId":"65r5sf8f8erbt454u5r822js0l","visitorSessionID":"65r5sf8f8erbt454u5r822js0l","visitorType":"new customer","visitorLifetimeValue":0};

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
