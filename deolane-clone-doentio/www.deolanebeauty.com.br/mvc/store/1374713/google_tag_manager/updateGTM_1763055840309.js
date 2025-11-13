	var updateData = {"visitorLoginState":"No","visitorId":"ks00kle7aoklpmqdkc4qr7itis","visitorSessionID":"ks00kle7aoklpmqdkc4qr7itis","visitorType":"new customer","visitorLifetimeValue":0};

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
