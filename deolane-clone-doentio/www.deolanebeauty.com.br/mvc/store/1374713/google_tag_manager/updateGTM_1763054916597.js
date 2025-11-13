	var updateData = {"visitorLoginState":"No","visitorId":"pr0h7shh2fpr08doqhfuosqmgo","visitorSessionID":"pr0h7shh2fpr08doqhfuosqmgo","visitorType":"new customer","visitorLifetimeValue":0};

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
