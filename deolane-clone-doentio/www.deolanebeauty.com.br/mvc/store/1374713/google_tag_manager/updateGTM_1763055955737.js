	var updateData = {"visitorLoginState":"No","visitorId":"5ko1cn3gm6hcb8h63318p0049q","visitorSessionID":"5ko1cn3gm6hcb8h63318p0049q","visitorType":"new customer","visitorLifetimeValue":0};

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
