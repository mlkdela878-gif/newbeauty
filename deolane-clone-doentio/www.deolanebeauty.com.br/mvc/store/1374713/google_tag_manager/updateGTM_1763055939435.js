	var updateData = {"visitorLoginState":"No","visitorId":"thhuaqrrsk5eqpu2smprumkf67","visitorSessionID":"thhuaqrrsk5eqpu2smprumkf67","visitorType":"new customer","visitorLifetimeValue":0};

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
