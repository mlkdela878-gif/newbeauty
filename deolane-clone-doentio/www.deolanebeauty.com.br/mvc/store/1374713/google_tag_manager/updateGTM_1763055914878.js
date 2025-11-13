	var updateData = {"visitorLoginState":"No","visitorId":"2kvhu2e3j47ec3jekdpaeti0gi","visitorSessionID":"2kvhu2e3j47ec3jekdpaeti0gi","visitorType":"new customer","visitorLifetimeValue":0};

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
