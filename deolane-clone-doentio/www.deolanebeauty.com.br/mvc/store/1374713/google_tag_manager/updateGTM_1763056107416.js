	var updateData = {"visitorLoginState":"No","visitorId":"4mr4n8npe0c9m6m1dapkqpe1n2","visitorSessionID":"4mr4n8npe0c9m6m1dapkqpe1n2","visitorType":"new customer","visitorLifetimeValue":0};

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
