	var updateData = {"visitorLoginState":"No","visitorId":"620pofk0g5gck9e9tjtngqoeas","visitorSessionID":"620pofk0g5gck9e9tjtngqoeas","visitorType":"new customer","visitorLifetimeValue":0};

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
