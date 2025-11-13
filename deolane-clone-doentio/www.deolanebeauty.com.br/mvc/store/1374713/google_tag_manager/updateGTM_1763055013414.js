	var updateData = {"visitorLoginState":"No","visitorId":"5rojlnov7m3ru48jchccdk4rtr","visitorSessionID":"5rojlnov7m3ru48jchccdk4rtr","visitorType":"new customer","visitorLifetimeValue":0};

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
