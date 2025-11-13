	var updateData = {"visitorLoginState":"No","visitorId":"nt7cel37tg7rug811t2rd628lf","visitorSessionID":"nt7cel37tg7rug811t2rd628lf","visitorType":"new customer","visitorLifetimeValue":0};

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
