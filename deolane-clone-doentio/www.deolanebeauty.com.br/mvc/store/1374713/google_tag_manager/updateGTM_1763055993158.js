	var updateData = {"visitorLoginState":"No","visitorId":"rur2ugs6mmcamu37im2mjnkq5p","visitorSessionID":"rur2ugs6mmcamu37im2mjnkq5p","visitorType":"new customer","visitorLifetimeValue":0};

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
