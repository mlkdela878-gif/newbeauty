	var updateData = {"visitorLoginState":"No","visitorId":"ni5io054ec9ha35c40ub5audb0","visitorSessionID":"ni5io054ec9ha35c40ub5audb0","visitorType":"new customer","visitorLifetimeValue":0};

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
