	var updateData = {"visitorLoginState":"No","visitorId":"e2kl3lae1c8e2egss7br02idm2","visitorSessionID":"e2kl3lae1c8e2egss7br02idm2","visitorType":"new customer","visitorLifetimeValue":0};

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
