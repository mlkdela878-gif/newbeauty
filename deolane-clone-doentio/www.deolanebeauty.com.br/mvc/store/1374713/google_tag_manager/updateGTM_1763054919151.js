	var updateData = {"visitorLoginState":"No","visitorId":"1t8vtb0lo8fl72gkbajfrua4o4","visitorSessionID":"1t8vtb0lo8fl72gkbajfrua4o4","visitorType":"new customer","visitorLifetimeValue":0};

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
