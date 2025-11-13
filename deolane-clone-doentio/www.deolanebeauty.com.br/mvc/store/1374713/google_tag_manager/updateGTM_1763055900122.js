	var updateData = {"visitorLoginState":"No","visitorId":"bkj8ut1dh5hkn9m8et8hra179p","visitorSessionID":"bkj8ut1dh5hkn9m8et8hra179p","visitorType":"new customer","visitorLifetimeValue":0};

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
