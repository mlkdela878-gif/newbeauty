	var updateData = {"visitorLoginState":"No","visitorId":"su5s8a3bknta0450ub8bi1ol0c","visitorSessionID":"su5s8a3bknta0450ub8bi1ol0c","visitorType":"new customer","visitorLifetimeValue":0};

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
